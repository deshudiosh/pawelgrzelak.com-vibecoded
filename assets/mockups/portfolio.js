// Shared by the published portfolio and the Seans previews.
const style = document.documentElement.dataset.style;
const reelEdition = document.documentElement.hasAttribute('data-showreel');
const artistEdition = document.documentElement.hasAttribute('data-artist');
const workLabel = artistEdition
    ? '<span class="work-wide">All projects</span><span class="work-mobile">Selected works</span>'
    : 'All projects';
const livePreview = document.documentElement.hasAttribute('data-preview');
const siteRoot = document.documentElement.dataset.siteRoot;
const home = siteRoot || (livePreview ? './' : artistEdition ? 'seans-07.html' : reelEdition ? 'seans-06.html' : style + '.html');
// Media paths are relative to this script, including on nested GitHub Pages routes.
const scriptURL = document.currentScript.src;
const mediaPath = path => livePreview ? path.replace(/^\.\.\/\.\.\//, './') : new URL(path, scriptURL).href;
const edition = document.title.split(' · ').pop();
const showcase = style === 'seans' || style === 'indeks';
const projects = [
    {
        id: 'specimens', title: 'Specimens', year: 2022, type: 'Personal art project',
        clip: '../../assets/specimens_vol1', opening: '../../specimens/specimens_landing',
        intro: 'Specimens is a series of short animations imagining the creatures a deep-sea expedition might encounter. Their shapes and movements echo those seen in footage of marine life, from the slow pulse of a tentacle to the way a creature folds as it turns in the water.',
        plates: [
            { film: 'e' }, { film: 'a' },
            { photo: '../../specimens/1174x788_spec_a.jpg', label: 'Specimen A · Detail', alt: 'Translucent branches with yellow tips against black', story: 'project-story' },
            { film: 'c' },
            { photo: '../../specimens/587x394_spec_c_portugese_man_o_war.jpg', label: 'Azores · Reference', latinName: 'Physalia physalis', alt: 'A Portuguese man o’ war on an Azorean beach', note: 'On a beach in the Azores, I came across a Portuguese man o’ war. I used its clear float as the starting point for Specimen C, whose body swells and shrinks in an uneven rhythm.' },
            { film: 'd', story: 'project-story-continued' },
            ...(artistEdition ? [] : [
                { photo: '../../specimens/1174x788_spec_d.jpg', label: 'Specimen D · Detail', alt: 'A close view of the yellow-green lobes of Specimen D' }
            ]),
            { film: 'b' }
        ]
    },
    {
        id: 'embroidery', title: 'Embroidery', year: 2026, type: 'Personal animation',
        clip: '../../assets/embroidery',
        intro: 'A leaf takes shape one stitch at a time. As the threads turn, the light picks out the direction of each stitch.',
        plates: [
            { photo: 'embroidery-1.webp', label: 'Leaf', alt: 'Turquoise threads shaping a leaf on dark cloth' },
            { photo: 'embroidery-2.webp', label: 'Stitch detail', lensTitle: 'Stitches', alt: 'Slender gold and pink stitches seen close up' }
        ]
    },
    {
        id: 'specimens-vol2', title: 'Specimens Vol. 2', year: 2023, type: 'Personal art project',
        clip: '../../assets/specimens_vol2',
        intro: 'This volume continues my series of imaginary deep-sea creatures. The camera follows three new specimens in the dark, moving close enough to pick out a single filament as it bends.',
        plates: [
            { film: 'g', quote: 'For this volume, I imagined a limb halfway between an octopus’s arm and a tarantula’s leg. It could curl along its length or fold at a sharp angle. I looked to jellyfish for the translucent membranes that stretch between the limbs.' },
            { film: 'f' },
            { photo: '../../specimens-vol2/specimen-f-detail.jpg', label: 'Specimen F · Detail', alt: 'Clear beads at the tips of the antennae', mobileNote: 'For Specimen F, I focused on its slender antennae. Each curves in a slightly different arc and ends in a tiny translucent bead.' },
            { film: 'h' },
            { photo: '../../specimens-vol2/microplancton.webp', label: 'Microplankton', lensTitle: 'Micro&shy;plankton', alt: 'Tiny suspended specks by a green lobe of Specimen H', note: 'I used microplankton to make the movement of the water visible. As the creatures swim, tiny specks trace the currents they leave behind.' }
        ]
    },
    {
        id: 'mushrooms', title: 'Mushrooms', year: 2026, type: 'Personal animation',
        clip: '../../assets/mushrooms',
        intro: 'A close look at the different ways mushrooms grow, from a single cap rising through moss to a cluster spreading along a branch.',
        plates: [
            { photo: 'mushrooms-1.webp', label: 'Forest floor', alt: 'A red mushroom with white spots standing in sunlit moss' },
            { photo: 'mushrooms-2.webp', label: 'Cluster', alt: 'Small pink fungi growing along the edge of a mossy branch' }
        ]
    },
    {
        id: 'gemmules', title: 'Gemmules', year: 2022, type: 'Personal animation',
        clip: '../../assets/gemmules',
        intro: 'Short motion studies built from clusters of repeating organic forms. Fine black traces follow each change in shape.',
        plates: [
            { photo: 'gemmules-1.webp', label: 'Pair', lensTitle: 'Filaments', alt: 'Two groups of fine black filaments drawn against white' },
            { photo: 'gemmules-2.webp', label: 'Variations', alt: 'Six different clusters of looping filaments' }
        ]
    }
];
const requested = siteRoot ? document.body.dataset.project : new URLSearchParams(location.search).get('project');
const project = projects.find(item => item.id === requested);
const pathFor = item => siteRoot ? siteRoot + item.id + '/' : home + '?project=' + item.id;
const count = n => String(n).padStart(2, '0');
const arrow = '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 12h17M12 4l8 8-8 8"/></svg>';
const flower = `<svg class="flower" viewBox="-51 -51 102 102" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">
    ${Array.from({ length: 22 }, (_, i) => `<ellipse cy="-23" rx="8.5" ry="25" transform="rotate(${i * 360 / 22}) skewX(15)"/>`).join('')}
</svg>`;

function player(clip, label, controls = false) {
    return `<video muted playsinline loop preload="none" data-clip="${clip}" ${controls ? 'controls' : ''} aria-label="${label}"></video>`;
}

function opening() {
    if (showcase) return showcaseOpening();
    const target = project ? '#gallery' : '#work';
    const title = project ? project.title : 'Paweł <em>Grzelak</em>';
    const info = project ? project.type + ' / ' + project.year : '3D Artist &amp; Animator';
    const video = project ? project.opening || project.clip : '../../assets/landing';
    const root = project ? home : '';
    return `<header class="opening" id="top">
        <div class="movie">${player(video, project ? project.title : 'Showreel')}</div>
        <nav class="navigation" aria-label="Portfolio">
            <a class="brand" href="${root}#top" aria-label="Paweł Grzelak, home">${style === 'zielnik' ? flower : 'PG'}</a>
            <div class="links">
                <a href="${root}#work">Work</a>
                <a href="${root}#about">About</a>
                <a href="https://pawelgrzelak.gumroad.com/" target="_blank" rel="noopener">Tutorials</a>
                <a href="${root}#contact">Contact</a>
            </div>
        </nav>
        <div class="heading">
            ${style === 'piasek' && !project ? flower : ''}
            <h1>${title}</h1>
            <p class="role micro">${info}</p>
        </div>
        <div class="baseline">
            <a class="scroll micro" href="${target}">${project ? 'View project' : 'Selected work'} ${arrow}</a>
            <button type="button" class="play" aria-label="Play video">
                <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path class="start" d="M6 3.5 16 10 6 16.5Z"/><path class="stop" d="M5.5 4h3v12h-3zm6 0h3v12h-3z"/>
                </svg>
            </button>
        </div>
    </header>`;
}

function card(item, i) {
    return `<a class="card" href="${pathFor(item)}">
        <div class="cover">${player(item.clip, item.title)}</div>
        <div class="caption">
            <span class="number micro">${style === 'zielnik' ? 'Fig. ' : ''}${count(i + 1)}</span>
            <h3>${item.title}</h3>
            <span class="year micro">${item.year}</span>
            ${arrow}
        </div>
    </a>`;
}

function work() {
    const listing = showcase ? showcaseWork() : `<section class="frame" id="work">
        <div class="section-head">
            <h2>Selected <em>Work</em></h2>
            <span class="micro">${count(projects.length)} projects</span>
        </div>
        <div class="collection">${projects.map(card).join('')}</div>
    </section>`;
    return listing + `<section class="frame bio" id="about">
        <h2>About <em>Me</em></h2>
        <div>
            <p class="lead">I’m Paweł Grzelak, a 3D artist and animator. I take inspiration from the natural world, especially the small movements that are easy to miss.</p>
            <h3 class="micro">Exhibitions</h3>
            <a href="https://www.museum-week.org/reconciliation-with-the-living">Reconciliation with the Living
                ${artistEdition ? '<span class="work-mobile">MuseumWeek<br>Online, 2022 · Florence, 2023</span>' : ''}
                <span class="work-wide">MuseumWeek · 2022–23</span>
            </a>
            <a href="https://verse.works/exhibitions/symplasmaexperiment-imperfections">Imperfections <span>London · 2023</span></a>
            <a href="https://verse.works/exhibitions/the-green-collection">The Green Collection <span>London · 2022</span></a>
            ${artistEdition ? `<div class="bio-more">
                <h3 class="micro">Articles</h3>
                <a href="https://www.sidefx.com/specimens/">Specimens <span>SideFX · Interview</span></a>
                ${siteRoot ? '' : `<h3 class="micro">Competitions</h3>
                <p class="pending-entry">Mushroom Generator <span>Details to follow</span></p>`}
            </div>` : ''}
        </div>
    </section>`;
}

// Story sections follow their gallery items without taking a number.
function specimenStory(id, quote) {
    if (quote) {
        return `<section class="specimen-story" id="project-story">
            <h2>Project story</h2>
            <p>${quote}</p>
        </section>`;
    }
    if (id === 'project-story-continued') {
        return `<section class="specimen-story" id="project-story-continued">
            <h2>Project story · continued</h2>
            <p>Fast forward to today, and I find myself exploring a new frontier of discovery — the digital realm. <i>Specimens</i> is a collection of procedurally generated and animated imaginary creatures that draw inspiration from the deep-sea organisms discovered in the Mariana Trench. I’ve combined patterns, behaviors, and structures from these organisms to create new digital life forms that blur the line between science and art.</p>
        </section>`;
    }
    return `<section class="specimen-story" id="project-story">
        <h2>Project story</h2>
        <p>In 1960, we accomplished a historic feat when we reached the deepest known point on the Earth's surface — the ocean floor of the Mariana Trench, which lies at a depth of 10,916 meters. As scientists, we had long assumed that no multicellular organisms could survive in such a harsh environment. However, to our surprise, we found that the deep sea was teeming with life, with many species still waiting to be discovered.</p>
    </section>
    <section class="specimen-story" id="exhibition">
        <h2>Exhibition</h2>
        <p>MuseumWeek featured <i>Specimens</i> in <a href="https://verse.works/exhibitions/reconciliation-with-the-living">Reconciliation with the Living</a>, online on Verse in 2022 and at Aria Art Gallery in Florence in 2023.</p>
    </section>`;
}

function plate(item, i) {
    const name = item.film ? 'Specimen ' + item.film.toUpperCase() : item.label;
    const content = item.film
        ? player('../../' + project.id + '/specimen-' + item.film, name, true)
        : `<img loading="lazy" decoding="async" src="${mediaPath(item.photo)}" alt="${item.alt}">`;
    return `<figure class="${item.film ? 'film' : 'still'}">
        ${content}
        <figcaption><span class="micro">${style === 'zielnik' ? 'Fig. ' : ''}${count(i + 1)}</span> ${name}</figcaption>
        ${item.note ? `<p>${item.note}</p>` : ''}
        ${artistEdition && item.mobileNote ? `<p class="mobile-plate">${item.mobileNote}</p>` : ''}
    </figure>${artistEdition && (item.story || item.quote) ? specimenStory(item.story, item.quote) : ''}`;
}

function gallery() {
    const i = projects.indexOf(project);
    const next = projects[(i + 1) % projects.length];
    return `<section class="frame" id="gallery" aria-label="${project.title}">
        <div class="intro">
            <h2 class="micro">${project.plates[0].film ? 'The series' : 'The project'}</h2>
            <p class="lead">${project.intro}</p>
        </div>
        <div class="plates ${project.plates[0].film ? 'series' : 'pair'}">${project.plates.map(plate).join('')}</div>
        <nav class="next" aria-label="Project navigation">
            <a class="return micro" href="${home}#work">${arrow} All work</a>
            <a href="${pathFor(next)}"><span class="micro">Next project</span><strong>${next.title} ${arrow}</strong></a>
        </nav>
    </section>`;
}

function footer() {
    return `<footer class="frame" id="contact">
        <h2>Contact</h2>
        <div>
            <a class="email" href="mailto:pawelgrzelak.3d@gmail.com">pawelgrzelak.3d@gmail.com ${arrow}</a>
            <div class="social">
                <a href="https://www.instagram.com/pgvisuals/">Instagram</a>
                <a href="https://www.behance.net/pawelgrzelak">Behance</a>
                <a href="https://x.com/pawelgrzelakvis">X</a>
                <a href="https://pawelgrzelak.gumroad.com/">Gumroad</a>
            </div>
        </div>
        <div class="colophon">
            <span>© 2026 Paweł Grzelak</span>
            ${reelEdition ? `<a href="${home}#work">${workLabel}</a>` : `<a href="index.html" lang="pl">${edition} · Wszystkie makiety</a>`}
            <a href="#top" aria-label="Back to top">${arrow}</a>
        </div>
    </footer>`;
}

if (project) {
    if (!siteRoot) document.title = project.title + ' · ' + document.title;
    document.body.classList.add('project', project.id);
}
document.body.innerHTML = opening() + '<main>' + (project ? gallery() : work()) + '</main>' + footer();
if (artistEdition) {
    const nav = document.querySelector('.artist-nav');
    const visibleFraction = .6;
    const revealNav = new IntersectionObserver(([entry]) => {
        nav.classList.toggle('visible', entry.intersectionRatio < visibleFraction);
    }, { threshold: visibleFraction });
    revealNav.observe(document.querySelector('.stage'));
}

// Only attach one size of each clip. Gallery films stay on their posters until played.
const phone = matchMedia('(max-width: 767px)');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const openingVideo = document.querySelector('header video');
const toggle = document.querySelector('.play');
const onScreen = new Set();
let autoplay = !motion.matches;

function sources(video, loadClip, portrait = phone.matches) {
    const clip = video.dataset.clip;
    if (clip.endsWith('.mp4')) {
        if (loadClip && !video.hasAttribute('src')) video.src = clip;
        return;
    }
    // The Seans grid mixes portrait and landscape cards even on wide screens.
    const mobile = video.closest('.sheet') ? video.clientHeight > video.clientWidth : portrait;
    const landing = clip.endsWith('landing');
    const desktopSuffix = clip.startsWith('../../specimens/specimen-') ? '' : '-desktop';
    const base = mediaPath(clip) + (mobile ? '-mobile' : desktopSuffix);
    if (video.getAttribute('poster') !== base + '-poster.jpg') video.poster = base + '-poster.jpg';
    if (!loadClip || video.dataset.base === base) return;
    const replacing = Boolean(video.dataset.base);
    video.dataset.base = base;
    if (livePreview) {
        video.src = base + '.mp4';
        return;
    }
    const mp4 = landing ? (mobile ? '1080x1920' : '1920x1080') : (mobile ? '900x1600' : '1440x810');
    const webm = landing ? (mobile ? '720x1280' : '1280x720') : (mobile ? '540x960' : '960x540');
    // Keep the smaller H.264 rendition as a fallback for browsers without AV1 or VP9.
    video.innerHTML = `<source src="${base}-${mp4}.mp4" type='video/mp4; codecs="av01.0.08M.08"'>
        <source src="${base}-${webm}.webm" type='video/webm; codecs="vp9"'>
        ${siteRoot ? `<source src="${base}.mp4" type="video/mp4">` : ''}`;
    if (replacing) video.load();
}

function updateButton() {
    if (!toggle) return;
    toggle.classList.toggle('playing', !openingVideo.paused);
    toggle.setAttribute('aria-label', openingVideo.paused ? 'Play video' : 'Pause video');
}

function sync(video) {
    if (document.hidden || !onScreen.has(video) || document.body.classList.contains('viewing-specimen')) {
        video.pause();
        return;
    }
    const shouldPlay = reelEdition && video !== openingVideo ? !motion.matches : autoplay;
    sources(video, video.controls || shouldPlay);
    if (video.controls) return;
    if (shouldPlay) {
        video.muted = true;
        video.play().catch(() => updateButton());
    } else {
        video.pause();
    }
}

toggle?.addEventListener('click', () => {
    autoplay = openingVideo.paused;
    onScreen.forEach(sync);
});
openingVideo.addEventListener('play', updateButton);
openingVideo.addEventListener('pause', updateButton);

const visibility = new IntersectionObserver(entries => {
    for (const { target, intersectionRatio } of entries) {
        if (intersectionRatio >= .01) onScreen.add(target);
        else onScreen.delete(target);
        sync(target);
    }
}, { threshold: .01 });
sources(openingVideo, autoplay);
document.querySelectorAll('video').forEach(video => visibility.observe(video));
document.addEventListener('visibilitychange', () => onScreen.forEach(sync));
phone.addEventListener('change', () => onScreen.forEach(sync));
motion.addEventListener('change', () => {
    autoplay = !motion.matches;
    onScreen.forEach(sync);
});

if (showcase && !project && !reelEdition) initShowcase();
