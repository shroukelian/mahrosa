(() => {
    const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
    $('#year').textContent = new Date().getFullYear();
    const nav = $('#nav'), prog = $('#progress');
    addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', scrollY > 40);
        const h = document.documentElement; prog.style.width = (scrollY / (h.scrollHeight - h.clientHeight) * 100) + '%';
    }, { passive: true });
    const burger = $('#burger'), links = $('#links');
    burger.onclick = () => links.classList.toggle('open');
    $$('#links a').forEach(a => a.onclick = () => links.classList.remove('open'));
    const bw = $('#bubbles');
    for (let i = 0; i < 26; i++) {
        const b = document.createElement('i'); b.className = 'bub'; const s = 10 + Math.random() * 60;
        b.style.cssText = `width:${s}px;height:${s}px;left:${Math.random() * 100}%;animation-duration:${8 + Math.random() * 14}s;animation-delay:${-Math.random() * 20}s`; bw.appendChild(b);
    }
    const words = ['تنظيف الكنب والسجاد', 'تنظيف المنازل والفلل', 'عزل وتنظيف الخزانات', 'غسيل المكيفات', 'مكافحة الحشرات', 'تسليك المجاري', 'جلي البلاط والرخام'];
    const t = $('#typed'); let wi = 0, ci = 0, del = false;
    (function tick() {
        const w = words[wi]; t.textContent = w.slice(0, ci);
        if (!del && ci === w.length) { del = true; return setTimeout(tick, 1500); }
        if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; }
        ci += del ? -1 : 1; setTimeout(tick, del ? 35 : 80);
    })();
    const io = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) {
            const el = e.target; const i = [...el.parentElement.children].indexOf(el);
            el.style.transitionDelay = (i % 6) * 90 + 'ms'; el.classList.add('in'); io.unobserve(el);
            const n = el.querySelector('[data-n]'); if (n) count(n);
        }
    }), { threshold: .15 });
    $$('.reveal').forEach(el => io.observe(el));
    function count(n) {
        const to = +n.dataset.n, s = n.dataset.s || ''; let c = 0; const st = Math.max(1, Math.ceil(to / 40));
        const id = setInterval(() => { c = Math.min(to, c + st); n.textContent = c + s; if (c >= to) clearInterval(id); }, 35);
    }
    $$('.fq').forEach(f => f.querySelector('button').onclick = () => {
        const open = f.classList.toggle('open'); const d = f.querySelector('div'); d.style.maxHeight = open ? d.scrollHeight + 'px' : 0;
    });
    const spot = $('#spot');
    addEventListener('pointermove', e => { spot.style.left = e.clientX + 'px'; spot.style.top = e.clientY + 'px'; });
    if (matchMedia('(hover:hover)').matches) {
        $$('.tilt').forEach(c => {
            c.addEventListener('pointermove', e => {
                const r = c.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
                c.style.transition = 'transform .1s'; c.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
            });
            c.addEventListener('pointerleave', () => { c.style.transition = 'transform .5s'; c.style.transform = ''; });
        });
        $$('.magnet').forEach(b => {
            b.addEventListener('pointermove', e => {
                const r = b.getBoundingClientRect();
                b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .3}px)`;
            });
            b.addEventListener('pointerleave', () => b.style.transform = '');
        });
    }
    const ba = $('#ba'), bb = $('#baBefore'), bh = $('#baHandle'); let drag = false;
    function setPos(x) {
        const r = ba.getBoundingClientRect(); let p = Math.min(100, Math.max(0, (x - r.left) / r.width * 100));
        bh.style.left = p + '%'; bb.style.clipPath = `inset(0 0 0 ${p}%)`;
    }
    ba.addEventListener('pointerdown', e => { drag = true; setPos(e.clientX); });
    addEventListener('pointerup', () => drag = false);
    addEventListener('pointermove', e => { if (drag) setPos(e.clientX); });
    const secs = $$('section[id]'), ls = $$('#links a');
    addEventListener('scroll', () => {
        let cur = ''; secs.forEach(s => { if (scrollY >= s.offsetTop - 140) cur = s.id; });
        ls.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
    }, { passive: true });

    const gi = $$('.g-item');
    const gio = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) {
            const i = gi.indexOf(e.target); setTimeout(() => e.target.classList.add('in'), (i % 4) * 120); gio.unobserve(e.target);
        }
    }), { threshold: .2 });
    gi.forEach(g => gio.observe(g));
    $$('.g-tabs button').forEach(b => b.onclick = () => {
        $$('.g-tabs button').forEach(x => x.classList.remove('on')); b.classList.add('on');
        gi.forEach(g => {
            const show = b.dataset.f === 'all' || g.dataset.c === b.dataset.f;
            g.classList.toggle('hide', !show); if (show) { g.classList.remove('in'); requestAnimationFrame(() => requestAnimationFrame(() => g.classList.add('in'))); }
        });
    });
    const lb = $('#lb'), lbi = $('#lbImg');
    gi.forEach(g => g.onclick = () => { lbi.src = g.querySelector('img').src; lb.classList.add('open'); });
    lb.onclick = e => { if (e.target !== lbi) lb.classList.remove('open'); };
    addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('open'); });
    $('#qForm').addEventListener('submit', e => {
        e.preventDefault();
        const m = `السلام عليكم، أريد عرض سعر من شركة المحروسة للتنظيف%0Aالاسم: ${encodeURIComponent($('#qn').value)}%0Aالخدمة: ${encodeURIComponent($('#qs').value)}%0Aالحي: ${encodeURIComponent($('#qh').value)}%0Aالتفاصيل: ${encodeURIComponent($('#qd').value || '-')}`;
        window.open(`https://wa.me/966566785618?text=${m}`, '_blank');
    });
    $$('#hoods .hood').forEach((h,i)=>h.style.setProperty('--i',i));
})();