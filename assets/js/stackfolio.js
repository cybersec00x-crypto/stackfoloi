let main = document.querySelector('main');
let user = JSON.parse(localStorage.getItem('user'));
if (!user) {
    window.location.replace('login.html');
}

function editpg() {
    let welcometxt = document.createElement('h2');
    welcometxt.textContent = 'Hello, ' + user.username;
    main.appendChild(welcometxt);

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function field(labelText, input) {
        const box = el('div', 'field');
        const label = el('label', null, labelText);
        label.htmlFor = input.id;
        box.appendChild(label);
        box.appendChild(input);
        return box;
    }

    const form = el('form', 'login-form');
    form.noValidate = true;
    form.appendChild(el('h2', null, 'Build your page'));

    // 1) display name
    const nameInp = el('input');
    nameInp.id = 'displayname'; nameInp.type = 'text'; nameInp.maxLength = 40;

    // 2) الصورة
    const imgInp = el('input');
    imgInp.id = 'photo'; imgInp.type = 'file'; imgInp.accept = 'image/png,image/jpeg,image/webp';

    // 3) الوصف
    const descInp = el('textarea');
    descInp.id = 'description'; descInp.rows = 4; descInp.maxLength = 300;

    // 4) العنوان الوظيفي
    const titleInp = el('input');
    titleInp.id = 'headline'; titleInp.type = 'text'; titleInp.maxLength = 60;

    // 5) الفيديوهات
    const vidInp = el('textarea');
    vidInp.id = 'videos'; vidInp.rows = 3; vidInp.maxLength = 600;
    vidInp.placeholder = 'One https link per line (up to 4)';

    const submit_btn = el('button', 'btn btn-dark', 'Save');
    submit_btn.type = 'submit';
    const msg = el('p', 'form-msg');
    msg.setAttribute('role', 'alert');

    form.appendChild(field('Display name', nameInp));
    form.appendChild(field('Photo', imgInp));
    form.appendChild(field('Description', descInp));
    form.appendChild(field('Title', titleInp));
    form.appendChild(field('Video links', vidInp));
    form.appendChild(submit_btn);
    form.appendChild(msg);
    main.appendChild(form);

    // ---------- التخزين ----------
    function save(data) {
        try {
            localStorage.setItem('portfolio', JSON.stringify(data));
            msg.classList.remove('error');
            msg.textContent = 'Saved.';
        } catch (err) {
            msg.classList.add('error');
            msg.textContent = 'Could not save. Try a smaller image.';
        }
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        msg.classList.add('error');

        const name  = nameInp.value.trim();
        const desc  = descInp.value.trim();
        const title = titleInp.value.trim();
        const file  = imgInp.files[0];
        const links = vidInp.value.split(/\r?\n/).map(s => s.trim()).filter(Boolean);

        // فحص المدخلات
        if (!/^[\p{L}\p{N} _.'-]{2,40}$/u.test(name)) {
            msg.textContent = 'Display name: 2-40 characters, letters, numbers, spaces and _ . \' - only.'; return;
        }
        if (desc.length < 10 || desc.length > 300) {
            msg.textContent = 'Description must be 10 to 300 characters.'; return;
        }
        if (!/^[\p{L}\p{N} _.,'&+\/-]{0,60}$/u.test(title)) {
            msg.textContent = 'Title: letters, numbers and basic punctuation only.'; return;
        }
        if (links.length > 4) { msg.textContent = 'Add up to 4 video links.'; return; }
        for (const l of links) {
            let u;
            try { u = new URL(l); } catch (err) { msg.textContent = 'One of the video links is not valid.'; return; }
            if (u.protocol !== 'https:') { msg.textContent = 'Video links must start with https://'; return; }
        }
        if (file && !['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
            msg.textContent = 'Choose a PNG, JPG or WebP image.'; return;
        }
        if (file && file.size > 1024 * 1024) {
            msg.textContent = 'The image must be under 1 MB.'; return;
        }

        const data = { name: name, image: '', description: desc, title: title, videos: links };

        if (file) {
            const reader = new FileReader();
            reader.onload = function () {
                data.image = reader.result; // الصورة كنص base64
                save(data);
            };
            reader.readAsDataURL(file);
        } else {
            save(data);
        }
    });
}

let portfolio = null;
try { portfolio = JSON.parse(localStorage.getItem('portfolio')); } catch (err) {}
function youtubeId(href) {
    const u = new URL(href);
    let id = '';
    if (u.hostname === 'youtu.be') {
        id = u.pathname.slice(1);
    } else if (['www.youtube.com', 'youtube.com', 'm.youtube.com'].includes(u.hostname)) {
        if (u.pathname === '/watch') {
            id = u.searchParams.get('v') || '';
        } else {
            const parts = u.pathname.split('/');
            if (['embed', 'shorts', 'live'].includes(parts[1])) id = parts[2] || '';
        }
    }
    return /^[\w-]{11}$/.test(id) ? id : '';
}

function isVideoFile(href) {
    return /\.(mp4|webm|ogg)$/i.test(new URL(href).pathname);
}
function proto() {
    let title = document.querySelector('title');
    title.textContent = (portfolio.title || portfolio.name) + ' | stackfolio';

    let htxt = document.createElement('h2');
    htxt.textContent = portfolio.name;
    main.appendChild(htxt);

    const frame = document.createElement('div');
    frame.className = 'brand-frame';

    // حلقة النص اللي بتلف
    const NS = 'http://www.w3.org/2000/svg';
    const ring = document.createElementNS(NS, 'svg');
    ring.setAttribute('viewBox', '0 0 200 200');
    ring.setAttribute('class', 'brand-ring');
    ring.setAttribute('aria-hidden', 'true');

    const defs = document.createElementNS(NS, 'defs');
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('id', 'ring-path');
    path.setAttribute('d', 'M 100,100 m -88,0 a 88,88 0 1,1 176,0 a 88,88 0 1,1 -176,0');
    defs.appendChild(path);
    ring.appendChild(defs);

    const text = document.createElementNS(NS, 'text');
    const textPath = document.createElementNS(NS, 'textPath');
    textPath.setAttribute('href', '#ring-path');
    textPath.setAttribute('textLength', '550');
    textPath.setAttribute('lengthAdjust', 'spacing');
    textPath.textContent = 'stackfolio \u2022 '.repeat(6);
    text.appendChild(textPath);
    ring.appendChild(text);
    frame.appendChild(ring);

    // الصورة (دايرة)
    let img = document.createElement('img');
    img.src = portfolio.image;
    img.alt = portfolio.name;
    img.className = 'immg';
    img.style.height = '150px';
    img.style.width = '150px';
    img.style.borderRadius = '50%';
    img.style.display = 'block';
    img.style.margin = 'auto';
    frame.appendChild(img);

    main.appendChild(frame);
        // العنوان الوظيفي (لو موجود)
    if (portfolio.title) {
        const t = document.createElement('p');
        t.className = 'proto-title';
        t.textContent = portfolio.title;
        main.appendChild(t);
    }

    // الوصف
    const desc = document.createElement('p');
    desc.className = 'proto-desc';
    desc.textContent = portfolio.description;
    main.appendChild(desc);

    // الفيديوهات
    if (portfolio.videos && portfolio.videos.length) {
        const grid = document.createElement('div');
        grid.className = 'videos';

        portfolio.videos.forEach(function (href) {
            let url;
            try { url = new URL(href); } catch (err) { return; }
            if (url.protocol !== 'https:') return;

            const id = youtubeId(url.href);

            if (id) {
                // يوتيوب
                const box = document.createElement('div');
                box.className = 'video-frame';
                const iframe = document.createElement('iframe');
                iframe.src = 'https://www.youtube-nocookie.com/embed/' + id;
                iframe.title = 'Video';
                iframe.loading = 'lazy';
                iframe.referrerPolicy = 'strict-origin-when-cross-origin';
                iframe.allow = 'encrypted-media; picture-in-picture';
                iframe.allowFullscreen = true;
                box.appendChild(iframe);
                grid.appendChild(box);

            } else if (isVideoFile(url.href)) {
                // ملف فيديو مباشر
                const box = document.createElement('div');
                box.className = 'video-frame';
                const video = document.createElement('video');
                video.src = url.href;
                video.controls = true;
                video.preload = 'metadata';
                box.appendChild(video);
                grid.appendChild(box);

            } else {
                // أي لينك تاني بيظهر كزرار
                const a = document.createElement('a');
                a.className = 'video-link';
                a.textContent = url.hostname;
                a.href = url.href;
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
                grid.appendChild(a);
            }
        });

        main.appendChild(grid);
    }
}

if (user && !portfolio) editpg();
if (user && portfolio) proto();