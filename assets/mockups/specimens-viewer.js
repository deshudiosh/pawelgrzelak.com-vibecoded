// Only the first Specimens project in the Seans preview has a mobile gallery.
if (project?.id === 'specimens') {
    const layout = new URLSearchParams(location.search).get('layout');
    if (['line', 'atlas', 'close'].includes(layout)) {
        document.body.dataset.layout = layout;
    }
    const reference = document.querySelector('#gallery .still:has(p)');
    if (reference) reference.id = 'azores';
    const mobileLayout = matchMedia('(max-width: 767px), (orientation: landscape) and (pointer: coarse) and (max-height: 540px)');
    let gallery;
    function updateGallery() {
        if (mobileLayout.matches && !gallery) gallery = createSpecimensGallery();
        gallery?.setMobile(mobileLayout.matches);
    }
    mobileLayout.addEventListener('change', updateGallery);
    updateGallery();
}

function createSpecimensGallery() {
    const originals = [...document.querySelectorAll('#gallery figure :is(video, img)')];
    const microscope = !document.body.dataset.layout;
    const labels = project.plates.map(item => {
        if (item.film) return 'Specimen ' + item.film.toUpperCase();
        if (microscope && item.latinName) return item.latinName + ' · Reference';
        return item.label;
    });
    const portrait = matchMedia('(orientation: portrait)');
    const icon = path => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
        stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
    const expand = icon('M14 4h6v6m0-6-7 7M10 20H4v-6m0 6 7-7');
    const chevron = icon('M9 5l7 7-7 7');
    const close = icon('M5 5l14 14M19 5 5 19');
    const play = icon('M6 4l13 8-13 8Z');
    const pause = icon('M8 5v14M16 5v14');
    const dialog = document.createElement('dialog');
    dialog.className = 'specimen-viewer';
    dialog.setAttribute('aria-label', 'Specimens gallery');
    dialog.innerHTML = `<div class="viewer-panel">
        <div class="viewer-media"></div>
        <div class="viewer-top">
            <span class="micro"></span>
            <button type="button" aria-label="Close gallery" autofocus>${close}</button>
        </div>
        <div class="viewer-bottom">
            <div class="viewer-playback">
                <button type="button" aria-label="Play video">${play}</button>
                <input type="range" min="0" max="1" value="0" step="0.01" aria-label="Video position">
            </div>
            <div class="viewer-nav">
                <button type="button" aria-label="Previous item">${chevron}</button>
                <span aria-live="polite" aria-atomic="true"></span>
                <button type="button" aria-label="Next item">${chevron}</button>
            </div>
        </div>
    </div>`;
    document.body.append(dialog);
    const stage = dialog.querySelector('.viewer-media');
    const position = dialog.querySelector('.viewer-top span');
    const name = dialog.querySelector('.viewer-nav span');
    const playback = dialog.querySelector('.viewer-playback');
    const seek = playback.querySelector('input');
    const [exit, togglePlay, prev, next] = dialog.querySelectorAll('button');
    let index = 0;
    let movie;
    let gesture;

    originals.forEach((element, i) => {
        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'specimen-expand';
        trigger.setAttribute('aria-label', 'Enlarge: ' + labels[i]);
        trigger.setAttribute('aria-haspopup', 'dialog');
        trigger.innerHTML = expand;
        const frame = document.createElement('div');
        frame.className = 'specimen-frame';
        element.before(frame);
        frame.append(element, trigger);
        if (element.tagName === 'IMG' && microscope) {
            const caption = frame.nextElementSibling;
            const [title, kind] = labels[i].split(' · ');
            const number = caption.querySelector('.micro');
            const latin = project.plates[i].latinName;
            frame.parentElement.classList.add('microscope');
            caption.innerHTML = `<span class="lens-only"><i${latin ? ' lang="la"' : ''}>${title}</i></span>
                <span class="micro">${number.textContent}<span class="lens-only"> / ${kind}</span></span>
                <span class="original-label">${project.plates[i].label}</span>`;
        }
        if (element.tagName === 'IMG' && ['atlas', 'line'].includes(document.body.dataset.layout)) {
            const caption = frame.nextElementSibling;
            const [title, kind] = labels[i].split(' · ');
            const label = document.createElement('span');
            label.className = 'still-label';
            const type = document.createElement('span');
            type.className = 'still-kind';
            type.textContent = kind;
            const name = document.createElement('span');
            name.className = 'still-name';
            name.textContent = title;
            label.append(name, type);
            caption.replaceChildren(caption.querySelector('.micro'), label);
        }
        trigger.addEventListener('click', () => {
            document.body.classList.add('viewing-specimen');
            onScreen.forEach(sync);
            dialog.showModal();
            show(i, element.currentTime);
        });
    });

    function updatePlayback() {
        const stopped = !movie || movie.paused;
        togglePlay.innerHTML = stopped ? play : pause;
        togglePlay.setAttribute('aria-label', stopped ? 'Play video' : 'Pause video');
    }

    function unload() {
        if (movie) {
            movie.pause();
            movie.removeAttribute('src');
            movie.replaceChildren();
            movie.load();
            movie = null;
        }
        stage.replaceChildren();
    }

    function show(i, time = 0, resume = !motion.matches) {
        unload();
        index = (i + originals.length) % originals.length;
        const source = originals[index];
        position.textContent = count(index + 1) + ' / ' + count(originals.length);
        name.textContent = labels[index];
        playback.hidden = source.tagName === 'IMG';
        if (playback.hidden) {
            const photo = new Image();
            photo.alt = source.alt;
            photo.draggable = false;
            photo.src = source.src;
            stage.append(photo);
            return;
        }
        const video = document.createElement('video');
        movie = video;
        video.muted = video.loop = video.playsInline = true;
        video.setAttribute('aria-label', labels[index]);
        video.dataset.clip = source.dataset.clip;
        seek.value = 0;
        seek.disabled = true;
        video.onloadedmetadata = () => {
            if (video !== movie) return;
            seek.max = video.duration;
            seek.disabled = false;
            if (time > 0) video.currentTime = time % video.duration;
        };
        video.ontimeupdate = () => {
            if (video === movie && !seek.matches(':active')) seek.value = video.currentTime;
        };
        video.onplay = video.onpause = updatePlayback;
        stage.append(video);
        sources(video, true, portrait.matches);
        updatePlayback();
        if (resume) video.play().catch(updatePlayback);
    }

    function finish() {
        if (!dialog.open) return;
        gesture = null;
        unload();
        dialog.close();
        document.body.classList.remove('viewing-specimen');
        onScreen.forEach(sync);
    }
    exit.onclick = finish;
    dialog.oncancel = event => { event.preventDefault(); finish(); };
    dialog.onclick = event => {
        if (event.target === dialog) finish();
    };
    portrait.addEventListener('change', () => {
        if (movie) show(index, movie.currentTime, !movie.paused);
    });
    function move(step) {
        stage.style.setProperty('--slide-from', step * 18 + 'px');
        show(index + step);
    }
    prev.onclick = () => move(-1);
    next.onclick = () => move(1);
    togglePlay.onclick = () => {
        if (!movie) return;
        if (movie.paused) movie.play().catch(updatePlayback);
        else movie.pause();
    };
    seek.oninput = () => { if (movie) movie.currentTime = Number(seek.value); };
    dialog.onkeydown = event => {
        if (event.target === seek) return;
        if (event.key === 'ArrowLeft') prev.click();
        if (event.key === 'ArrowRight') next.click();
    };
    stage.onpointerdown = event => {
        if (!event.isPrimary) { gesture = null; return; }
        gesture = { x: event.clientX, y: event.clientY };
        stage.setPointerCapture(event.pointerId);
    };
    stage.onpointercancel = () => { gesture = null; };
    stage.onpointerup = event => {
        if (!gesture) return;
        const dx = event.clientX - gesture.x;
        const dy = event.clientY - gesture.y;
        gesture = null;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3) {
            move(dx < 0 ? 1 : -1);
        }
    };
    return {
        setMobile(enabled) {
            if (!enabled) finish();
            document.body.classList.toggle('specimen-mobile', enabled);
            originals.forEach(item => {
                if (item.tagName === 'VIDEO') {
                    item.controls = !enabled;
                    if (!enabled) item.pause();
                }
            });
            onScreen.forEach(sync);
        }
    };
}
