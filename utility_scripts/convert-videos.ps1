param(
    [ValidateSet('landing', 'thumbnail')]
    [string]$Preset,
    [switch]$SkipPosterOptimization,
    [Parameter(Position=0, ValueFromRemainingArguments=$true)]
    [string[]]$Files
)

$ErrorActionPreference = 'Stop'
if (-not $Files) {
    throw 'Drag source videos onto convert-videos.bat or pass their paths as arguments.'
}

$assets = Join-Path (Split-Path $PSScriptRoot) 'assets'
$null = [IO.Directory]::CreateDirectory($assets)
$encoders = & ffmpeg -hide_banner -encoders 2>$null
if ($encoders -match '\blibsvtav1\b') {
    $av1 = @('-c:v', 'libsvtav1', '-crf', '34', '-preset', '7')
} elseif ($encoders -match '\blibaom-av1\b') {
    $av1 = @('-c:v', 'libaom-av1', '-crf', '34', '-b:v', '0', '-cpu-used', '6', '-row-mt', '1')
} else {
    throw 'FFmpeg needs an AV1 encoder (libsvtav1 or libaom-av1).'
}
$vp9 = @('-c:v', 'libvpx-vp9', '-crf', '33', '-b:v', '0', '-deadline', 'good', '-cpu-used', '2', '-row-mt', '1')

# MP4 and poster dimensions, followed by WebM dimensions.
$sizes = @{
    thumbnail = @{ desktop = @('1440x810', '960x540'); mobile = @('900x1600', '540x960') }
    landing   = @{ desktop = @('1920x1080', '1280x720'); mobile = @('1080x1920', '720x1280') }
}

function Get-ScaleFilter([string]$Size) {
    $w, $h = $Size -split 'x'
    return "scale=w=${w}:h=${h}:force_original_aspect_ratio=decrease:flags=lanczos,pad=${w}:${h}:(ow-iw)/2:(oh-ih)/2,setsar=1"
}

function Invoke-Encode([string[]]$Arguments) {
    & ffmpeg -hide_banner -loglevel error -nostdin -y @Arguments
    if ($LASTEXITCODE -ne 0) { throw "FFmpeg failed to export $($Arguments[-1])." }
}

foreach ($file in $Files) {
    $source = Get-Item -LiteralPath $file
    $probe = & ffprobe -v error -select_streams v:0 -show_entries stream=width,height,duration -of json $source.FullName
    if ($LASTEXITCODE -ne 0) { throw "Cannot read $file." }
    $stream = ($probe -join '' | ConvertFrom-Json).streams | Select-Object -First 1
    if (-not $stream.width -or -not $stream.height) { throw "No video stream in $file." }
    $orientation = if ($stream.width -gt $stream.height) { 'desktop' } else { 'mobile' }
    # Accept both source names and older exports with repeated orientation suffixes.
    $name = $source.BaseName -replace '(?:[-_](?:desktop|mobile))+(?:[-_](?:\d+x\d+|\d+p))?$', ''
    $kind = $Preset
    if (-not $kind) {
        if ($name -match 'landing') {
            $kind = 'landing'
        } elseif ($name -match 'thumb|preview' -or $name -ne $source.BaseName) {
            $kind = 'thumbnail'
        } else {
            do { $answer = Read-Host "Preset for '$name' ([L]anding / [T]humbnail)" } until ($answer -match '^[lt]$')
            $kind = if ($answer -eq 'L') { 'landing' } else { 'thumbnail' }
        }
    }

    $high, $low = $sizes[$kind][$orientation]
    if ($kind -eq 'landing' -and $name -notmatch 'landing') { $name += '_landing' }
    if ($kind -eq 'landing') {
        $category = 'landings'
        $group = if ($name -eq 'landing') { 'home' } else { $name -replace '[-_]landing$', '' }
    } else {
        $category = 'cards'
        $group = $name
    }
    if ([string]::IsNullOrWhiteSpace($group.TrimEnd('.', ' '))) { throw "Missing project name in $file." }
    $outputDir = Join-Path (Join-Path $assets $category) $group
    $prefix = "$name-$orientation"
    $mp4 = "$prefix-$high.mp4"
    $webm = "$prefix-$low.webm"
    $poster = "$prefix-poster.jpg"
    if ($source.DirectoryName -in @($assets, $outputDir) -and $source.Name -in @($mp4, $webm, $poster)) {
        throw "The input is already an output file. Use the original source for $prefix."
    }
    $fullFilter = Get-ScaleFilter $high
    $smallFilter = Get-ScaleFilter $low
    $inputArgs = @('-i', $source.FullName, '-map', '0:v:0', '-an', '-map_metadata', '-1')
    $videoArgs = @('-pix_fmt', 'yuv420p')
    $stage = Join-Path $outputDir ([guid]::NewGuid().ToString())
    $null = [IO.Directory]::CreateDirectory($stage)
    Write-Host "$($source.Name) -> $kind / $orientation ($high MP4, $low WebM)"

    try {
        $jpgPath = Join-Path $stage $poster
        $seek = if ($stream.duration -as [double] -gt 0.25) { '0.25' } else { '0' }
        Invoke-Encode (@('-ss', $seek) + $inputArgs + @('-frames:v', '1', '-vf', $fullFilter, '-q:v', '2', $jpgPath))
        if (-not (Test-Path -LiteralPath $jpgPath)) { throw "Missing poster for $file." }
        if (-not $SkipPosterOptimization) {
            & powershell.exe -NoProfile -ExecutionPolicy Bypass -File (Join-Path $PSScriptRoot 'optimize-images.ps1') -NoPause $jpgPath
            if ($LASTEXITCODE -ne 0) { Write-Warning 'Keeping the locally generated JPG.' }
        }
        Invoke-Encode ($inputArgs + $videoArgs + @('-vf', "fps=24,$fullFilter") + $av1 + @('-movflags', '+faststart', '-write_tmcd', '0', (Join-Path $stage $mp4)))
        Invoke-Encode ($inputArgs + $videoArgs + @('-vf', "fps=24,$smallFilter") + $vp9 + @((Join-Path $stage $webm)))

        foreach ($output in @($mp4, $webm, $poster)) {
            Move-Item -LiteralPath (Join-Path $stage $output) -Destination (Join-Path $outputDir $output) -Force
        }
    } finally {
        # This directory contains only files from the current encode.
        Get-ChildItem -LiteralPath $stage -File | Remove-Item -Force
        [IO.Directory]::Delete($stage)
    }
}
