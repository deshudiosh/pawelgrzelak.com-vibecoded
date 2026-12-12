// Clips for the project selectors and the full showreel.
function previewClip(i) {
    if (i === -1) return '../../assets/landing';
    if (i === 0) return '../../specimens/specimen-' + (style === 'seans' ? 'e' : 'c');
    if (i === 2) return '../../specimens-vol2/specimen-g';
    return projects[i].clip;
}

function viewfinder() {
    // A fan of offset ellipses, drawn in the browser like a small wire sculpture.
    return `<svg class="signature" viewBox="-35 -35 70 70" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        ${Array.from({ length: 16 }, (_, i) =>
            `<ellipse cx="9" rx="22" ry="10" transform="rotate(${i * 22.5}) skewY(22)"/>`
        ).join('')}
    </svg>`;
}

function masthead() {
    const page = project ? home : '';
    return `<nav class="masthead" aria-label="Portfolio">
        <a class="wordmark" href="${page}#top">
            ${style === 'indeks' ? viewfinder() : ''}
            <span>Paweł Grzelak<small>3D Artist &amp; Animator</small></span>
        </a>
        <div class="mastlinks">
            <a href="${page}#work">${style === 'seans' ? 'Projects' : 'Frames'}</a>
            <a href="${page}#about">About</a>
            <a href="${page}#contact">Contact ${arrow}</a>
        </div>
    </nav>`;
}

function motionButton() {
    return `<button class="play" type="button" aria-label="Play video">
        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path class="start" d="M6 3.5 16 10 6 16.5Z"/><path class="stop" d="M5.5 4h3v12h-3zm6 0h3v12h-3z"/>
        </svg>
    </button>`;
}

function reelButton() {
    return `<button type="button" class="reel" aria-pressed="false">
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3 1.5 14 8 3 14.5Z"/></svg>
        <span>Showreel</span>
    </button>`;
}

function showcaseOpening() {
    if (artistEdition) return artistOpening();
    const clip = project ? project.opening || project.clip : previewClip(reelEdition ? -1 : 0);
    const fixedTitle = project?.title || (reelEdition ? 'Showreel' : '');
    const film = `<div class="stage-film">${player(clip, fixedTitle || projects[0].title)}</div>`;
    const meta = project ? project.type + ' / ' + project.year : 'Selected work &nbsp; / &nbsp; 2022 — 2026';
    const down = project
        ? `<a href="#gallery" class="down">View project ${arrow}</a>`
        : `<a href="#work" class="down">All projects ${arrow}</a>`;
    if (style === 'seans') {
        return `<header class="stage cinema" id="top">
            ${film}${masthead()}
            <div class="bill">
                <div class="headline" aria-live="polite" aria-atomic="true">
                    <p class="micro">${fixedTitle ? meta : 'Selected work &nbsp; / &nbsp; 01 of 05'}</p>
                    <h1>${fixedTitle || `<a class="destination" href="${pathFor(projects[0])}"><span>Specimens</span>${arrow}</a>`}</h1>
                </div>
                ${fixedTitle ? '' : `<div class="steppers">
                    <button class="previous" type="button" aria-label="Previous project">${arrow}</button>
                    <button class="following" type="button" aria-label="Next project">${arrow}</button>
                </div>`}
            </div>
            <div class="cinema-foot">
                ${fixedTitle ? down : `<div class="strip" role="group" aria-label="Select a film">
                    ${projects.map((item,i)=>`<button type="button" data-pick="${i}" aria-label="Preview ${item.title}" aria-pressed="${i === 0}">
                        <img src="stills/${item.id}.webp" width="192" height="108" alt="">
                    </button>`).join('')}
                </div>${reelButton()}`}
                ${motionButton()}
            </div>
        </header>`;
    }

    return `<header class="stage directory" id="top">
        ${masthead()}
        <div class="catalog">
            ${project ? `<div class="project-name"><p class="micro">${meta}</p><h1>${project.title}</h1>${down}</div>`
            : `<div class="directory-list">
                <div class="catalog-head"><h1 class="micro">Selected work</h1>${reelButton()}</div>
                ${projects.map((item,i)=>`<div class="catalog-row">
                    <button type="button" data-pick="${i}" aria-label="Preview ${item.title}" aria-pressed="${i === 0}">
                        <span class="serial">${count(i+1)}</span>${item.title}
                    </button>
                    <a href="${pathFor(item)}" aria-label="Open ${item.title}">${arrow}</a>
                </div>`).join('')}
            </div>`}
            <div class="print">
                <div class="window">
                    ${film}
                    ${project ? '' : `<a class="destination" aria-label="Open Specimens" href="${pathFor(projects[0])}"></a>`}
                    ${motionButton()}
                </div>
                ${project ? '' : `<div class="credit" aria-live="polite">
                    <span>Specimens &nbsp; / &nbsp; 2022</span>
                    <a href="${pathFor(projects[0])}"><span>View project</span>${arrow}</a>
                </div>`}
            </div>
        </div>
    </header>`;
}

function scrollIndicator(target, label) {
    return `<a class="scroll-indicator" href="#${target}" aria-label="${label}">
        <span class="mouse"><span class="wheel"></span></span>
        <span class="chevrons"><span></span><span></span><span></span></span>
    </a>`;
}

function artistOpening() {
    const page = project ? home : '';
    const clip = project ? project.opening || project.clip : previewClip(-1);
    const controls = project
        ? `<div class="cinema-foot">
            <a class="down" href="#gallery">View project ${arrow}</a>
            ${motionButton()}
        </div>${project.id === 'specimens' ? scrollIndicator('gallery', 'Scroll to the series') : ''}`
        : scrollIndicator('work', 'Scroll to projects');
    return `<nav class="artist-nav" aria-label="Portfolio">
        <a class="monogram" href="${page}#top" aria-label="Paweł Grzelak, home">PG</a>
        <div class="mastlinks">
            <a href="${page}#work">Work</a>
            <a href="${page}#about">About</a>
            <a href="https://pawelgrzelak.gumroad.com/" target="_blank" rel="noopener">Tutorials</a>
            <a href="${page}#contact">Contact</a>
        </div>
    </nav>
    <header class="stage cinema" id="top">
        <div class="stage-film">${player(clip, project?.title || 'Paweł Grzelak – selected animations')}</div>
        <div class="bill">
            <div class="headline">
                <p class="micro">${project ? project.type + ' / ' + project.year : '3D Artist &amp; Animator'}</p>
                <h1>${project ? project.title : 'Paweł Grzelak'}</h1>
                ${project ? '' : '<p class="artist-intro">I create 3D organisms inspired by the shapes and movements I see in nature.</p>'}
            </div>
        </div>
        ${controls}
    </header>`;
}

function showcaseWork() {
    const frames = [
        [0, '../../specimens/1174x788_spec_a.jpg','Specimen A'],
        [1, 'embroidery-2.webp','Stitch detail'],
        [2, '../../specimens-vol2/specimen-h-desktop-poster.jpg','Specimen H'],
        [3, 'mushrooms-2.webp','Cluster'],
        [0, '../../specimens/1174x788_spec_e.jpg','Specimen E'],
        [4, 'gemmules-1.webp','Pair']
    ];
    const cinema = style === 'seans';
    const items = cinema ? projects.map((item,i) => [i, item.clip+'-mobile-poster.jpg', item.title]) : frames;
    return `<section class="frame" id="work">
        <div class="section-head">
            <h2>${cinema ? workLabel : 'Selected frames'}</h2>
            <span class="micro">2022 — 2026</span>
        </div>
        <div class="stills">
            ${items.map(([i,src,label],n)=>`<a href="${pathFor(projects[i])}" class="sheet">
                <div>${reelEdition ? player(projects[i].clip, label) : `<picture>
                    ${cinema && n >= 3 ? `<source media="(min-width:768px)" srcset="${projects[i].clip}-desktop-poster.jpg">` : ''}
                    <img loading="lazy" decoding="async" src="${src}" alt="">
                </picture>`}</div>
                <h3>${label} ${arrow}</h3>
                <span class="micro">${cinema ? projects[i].year : count(n+1)+' / '+projects[i].title}</span>
            </a>`).join('')}
        </div>
    </section>`;
}


// The preview element is reused, so switching projects never leaves a hidden loop running.
function initShowcase() {
    const stage = document.querySelector('.stage');
    const picks = [...stage.querySelectorAll('[data-pick]')];
    const reel = stage.querySelector('.reel');
    const destination = stage.querySelector('.destination');
    const cinema = style === 'seans';
    let selected = 0;
    let lastProject = 0;
    let hoverTimer;

    function select(i) {
        clearTimeout(hoverTimer);
        if (i === selected) return;
        selected = i;
        if (i >= 0) lastProject = i;
        const item = projects[i];
        const url = item ? pathFor(item) : '#work';
        const label = item ? item.title : 'Showreel';
        destination.href = url;
        picks.forEach((button,j) => button.setAttribute('aria-pressed',j === i));
        reel.setAttribute('aria-pressed',!item);
        reel.querySelector('span').textContent = item ? 'Showreel' : 'Back to work';
        if (cinema) {
            stage.querySelector('.headline p').textContent = item ? 'Selected work  /  '+count(i+1)+' of '+count(projects.length) : 'Paweł Grzelak';
            destination.querySelector('span').textContent = label;
        } else {
            const credit = stage.querySelector('.credit');
            credit.firstElementChild.textContent = item ? label+'  /  '+item.year : label;
            credit.querySelector('a').href = url;
            credit.querySelector('a span').textContent = item ? 'View project' : 'View frames';
            destination.setAttribute('aria-label',item ? 'Open '+label : 'View frames');
        }
        openingVideo.setAttribute('aria-label', label);
        openingVideo.pause();
        openingVideo.dataset.clip = previewClip(i);
        if (!autoplay && openingVideo.dataset.base) {
            delete openingVideo.dataset.base;
            openingVideo.replaceChildren();
            openingVideo.load();
        }
        sources(openingVideo,false);
        sync(openingVideo);
    }

    function step(direction) {
        select((lastProject + direction + projects.length) % projects.length);
    }

    picks.forEach((button,i) => {
        button.addEventListener('click',()=>select(i));
        if (cinema) return;
        button.addEventListener('focus',()=>select(i));
        const row = button.parentElement;
        row.addEventListener('pointerenter',event=>{
            if (event.pointerType === 'mouse') hoverTimer=setTimeout(()=>select(i),105);
        });
        row.addEventListener('pointerleave',()=>clearTimeout(hoverTimer));
    });
    reel.addEventListener('click',()=>{
        if (selected !== -1) autoplay = true;
        select(selected === -1 ? lastProject : -1);
    });

    if (cinema) {
        stage.querySelector('.previous').addEventListener('click',()=>step(-1));
        stage.querySelector('.following').addEventListener('click',()=>step(1));
    }
    document.addEventListener('keydown',event=>{
        if (event.altKey || event.metaKey || event.ctrlKey || !onScreen.has(openingVideo)) return;
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        step(event.key === 'ArrowRight' ? 1 : -1);
        if (picks.includes(document.activeElement)) picks[selected].focus({preventScroll:true});
    });
    const surface = cinema ? stage : stage.querySelector('.window');
    let start;
    surface.addEventListener('touchstart', event=>{
        start = event.touches.length === 1 ? event.touches[0] : null;
    }, {passive:true});
    surface.addEventListener('touchend',event=>{
        if (!start) return;
        const last = event.changedTouches[0];
        const dx = last.clientX-start.clientX;
        if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5*Math.abs(last.clientY-start.clientY)) step(dx<0 ? 1 : -1);
        start = null;
    }, {passive:true});
}
