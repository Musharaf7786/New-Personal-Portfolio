/* ============ 3D SCENE: PHONE MOCKUP + FLOATING SHAPES (Three.js) ============ */
(function () {
    const canvas = document.getElementById('bg');
    if (!window.THREE) { canvas.style.display = 'none'; return; }
  
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch (e) { canvas.style.display = 'none'; return; }
  
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 8;
  
    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    const l1 = new THREE.PointLight(0x22d3ee, 2.4, 40); l1.position.set(6, 4, 6); scene.add(l1);
    const l2 = new THREE.PointLight(0x8b5cf6, 2.4, 40); l2.position.set(-6, -3, 5); scene.add(l2);
    const l3 = new THREE.PointLight(0xf472b6, 1.6, 40); l3.position.set(0, 6, -4); scene.add(l3);
    const l4 = new THREE.PointLight(0xffffff, 0.8, 40); l4.position.set(0, 0, 9); scene.add(l4);
  
    const root = new THREE.Group();
    scene.add(root);
  
    /* ---------- helpers ---------- */
    function roundedRect(w, h, r) {
      const s = new THREE.Shape();
      s.moveTo(-w / 2 + r, -h / 2);
      s.lineTo(w / 2 - r, -h / 2);
      s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
      s.lineTo(w / 2, h / 2 - r);
      s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
      s.lineTo(-w / 2 + r, h / 2);
      s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
      s.lineTo(-w / 2, -h / 2 + r);
      s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
      return s;
    }
  
    function rr(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h + 0); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }
  
    /* ---------- app screen drawn on a canvas ---------- */
    function makeScreenTexture() {
      const W = 540, H = 1122;
      const c = document.createElement('canvas');
      c.width = W; c.height = H;
      const ctx = c.getContext('2d');
      const F = 'Arial, Helvetica, sans-serif';
  
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#0f0c29'); bg.addColorStop(0.55, '#1a1445'); bg.addColorStop(1, '#0b2a4a');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  
      // glow blobs
      let g = ctx.createRadialGradient(430, 160, 0, 430, 160, 260);
      g.addColorStop(0, 'rgba(139,92,246,.45)'); g.addColorStop(1, 'rgba(139,92,246,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      g = ctx.createRadialGradient(80, 900, 0, 80, 900, 300);
      g.addColorStop(0, 'rgba(34,211,238,.35)'); g.addColorStop(1, 'rgba(34,211,238,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  
      // notch + status
      ctx.fillStyle = '#000'; rr(ctx, W / 2 - 70, 18, 140, 34, 17); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = '600 22px ' + F; ctx.textAlign = 'left';
      ctx.fillText('9:41', 38, 44);
      ctx.textAlign = 'right'; ctx.fillText('5G  100%', W - 38, 44);
  
      // greeting
      ctx.textAlign = 'left';
      ctx.fillStyle = '#9a9ab8'; ctx.font = '400 24px ' + F; ctx.fillText('Good morning,', 40, 120);
      ctx.fillStyle = '#fff'; ctx.font = '700 40px ' + F; ctx.fillText('Musharaf', 40, 168);
      // avatar
      const ag = ctx.createLinearGradient(430, 90, 500, 160);
      ag.addColorStop(0, '#22d3ee'); ag.addColorStop(1, '#8b5cf6');
      ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(470, 132, 34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = '700 26px ' + F; ctx.textAlign = 'center'; ctx.fillText('SM', 470, 142);
  
      // balance card
      const cg = ctx.createLinearGradient(40, 210, 500, 440);
      cg.addColorStop(0, '#22d3ee'); cg.addColorStop(0.55, '#6366f1'); cg.addColorStop(1, '#a855f7');
      ctx.fillStyle = cg; rr(ctx, 40, 210, 460, 230, 32); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.beginPath(); ctx.arc(440, 250, 110, 0, Math.PI * 2); ctx.fill();
      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.font = '400 24px ' + F; ctx.fillText('Account balance', 72, 266);
      ctx.fillStyle = '#fff'; ctx.font = '700 54px ' + F; ctx.fillText('₹ 48,250.00', 72, 338);
      ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.font = '400 24px ' + F; ctx.fillText('••••  ••••  4821', 72, 400);
  
      // quick actions
      const acts = [['↓', 'Deposit'], ['↑', 'Withdraw'], ['⇄', 'Transfer'], ['+', 'Open A/C']];
      acts.forEach((a, i) => {
        const cx = 40 + 55 + i * 123;
        ctx.fillStyle = 'rgba(255,255,255,.08)'; rr(ctx, cx - 42, 480, 84, 84, 26); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,.14)'; ctx.lineWidth = 2; rr(ctx, cx - 42, 480, 84, 84, 26); ctx.stroke();
        ctx.fillStyle = '#22d3ee'; ctx.font = '700 38px ' + F; ctx.textAlign = 'center'; ctx.fillText(a[0], cx, 536);
        ctx.fillStyle = '#cfcfe6'; ctx.font = '400 20px ' + F; ctx.fillText(a[1], cx, 598);
      });
  
      // recent
      ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.font = '700 28px ' + F; ctx.fillText('Recent activity', 40, 678);
      ctx.fillStyle = '#22d3ee'; ctx.font = '400 22px ' + F; ctx.textAlign = 'right'; ctx.fillText('See all', 500, 678);
      const rows = [
        ['Cash deposit', 'Today, 09:12', '+ ₹ 5,000', '#4ade80', '#22d3ee'],
        ['Fund transfer', 'Today, 08:47', '- ₹ 1,200', '#f87171', '#8b5cf6'],
        ['Account opened', 'Yesterday', 'New A/C', '#22d3ee', '#f472b6'],
        ['Bill payment', 'Yesterday', '- ₹ 860', '#f87171', '#6366f1']
      ];
      rows.forEach((r, i) => {
        const y = 710 + i * 96;
        ctx.fillStyle = 'rgba(255,255,255,.06)'; rr(ctx, 40, y, 460, 80, 22); ctx.fill();
        ctx.fillStyle = r[4]; ctx.beginPath(); ctx.arc(88, y + 40, 24, 0, Math.PI * 2); ctx.fill();
        ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.font = '600 24px ' + F; ctx.fillText(r[0], 130, y + 36);
        ctx.fillStyle = '#9a9ab8'; ctx.font = '400 19px ' + F; ctx.fillText(r[1], 130, y + 62);
        ctx.textAlign = 'right'; ctx.fillStyle = r[3]; ctx.font = '700 24px ' + F; ctx.fillText(r[2], 476, y + 48);
      });
  
      // home indicator
      ctx.fillStyle = 'rgba(255,255,255,.55)'; rr(ctx, W / 2 - 80, H - 30, 160, 7, 4); ctx.fill();
  
      const tex = new THREE.CanvasTexture(c);
      tex.anisotropy = 8;
      return tex;
    }
  
    /* ---------- phone ---------- */
    const phone = new THREE.Group();
    root.add(phone);
  
    const bodyGeo = new THREE.ExtrudeGeometry(roundedRect(1.84, 3.8, 0.3), {
      depth: 0.12, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 5, curveSegments: 18
    });
    bodyGeo.center();
    const body = new THREE.Mesh(bodyGeo, new THREE.MeshStandardMaterial({ color: 0x14142a, metalness: 0.95, roughness: 0.25, emissive: 0x1a1250, emissiveIntensity: 0.4 }));
    phone.add(body);
  
    const sw = 1.8, sh = 3.74;
    const screenGeo = new THREE.ShapeGeometry(roundedRect(sw, sh, 0.24), 18);
    const p = screenGeo.attributes.position, uv = screenGeo.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + sw / 2) / sw, (p.getY(i) + sh / 2) / sh);
    uv.needsUpdate = true;
    const screen = new THREE.Mesh(screenGeo, new THREE.MeshBasicMaterial({ map: makeScreenTexture() }));
    screen.position.z = 0.112;
    phone.add(screen);
  
    // soft glow plane behind the phone
    const glowCanvas = document.createElement('canvas');
    glowCanvas.width = glowCanvas.height = 256;
    const gctx = glowCanvas.getContext('2d');
    const gg = gctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    gg.addColorStop(0, 'rgba(139,92,246,.55)'); gg.addColorStop(0.5, 'rgba(34,211,238,.18)'); gg.addColorStop(1, 'rgba(0,0,0,0)');
    gctx.fillStyle = gg; gctx.fillRect(0, 0, 256, 256);
    const halo = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 8),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(glowCanvas), transparent: true, depthWrite: false })
    );
    halo.position.z = -0.8;
    root.add(halo);
  
    /* ---------- floating shapes (Flutter-style slanted bars + gems) ---------- */
    const mat = (c, e) => new THREE.MeshStandardMaterial({ color: c, metalness: 0.8, roughness: 0.25, emissive: c, emissiveIntensity: e || 0.35 });
  
    function slantedBar(w, h, slant) {
      const s = new THREE.Shape();
      s.moveTo(0, 0); s.lineTo(w, 0); s.lineTo(w + slant, h); s.lineTo(slant, h); s.closePath();
      const g = new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3 });
      g.center();
      return g;
    }
  
    const floaters = [];
    function addFloater(mesh, o) {
      mesh.userData = o; // r: orbit radius, a: start angle, s: speed, y: base height, spin: rotation speed
      root.add(mesh); floaters.push(mesh);
    }
  
    addFloater(new THREE.Mesh(slantedBar(0.9, 0.34, 0.34), mat(0x22d3ee, 0.5)), { r: 2.5, a: 0.4, s: 0.32, y: 1.7, spin: 0.6 });
    addFloater(new THREE.Mesh(slantedBar(1.1, 0.34, -0.34), mat(0x3b82f6, 0.45)), { r: 2.7, a: 2.3, s: 0.28, y: -1.5, spin: 0.5 });
    addFloater(new THREE.Mesh(slantedBar(0.7, 0.28, 0.28), mat(0x8b5cf6, 0.5)), { r: 2.3, a: 4.2, s: 0.36, y: 0.2, spin: 0.7 });
    addFloater(new THREE.Mesh(new THREE.OctahedronGeometry(0.3), mat(0xf472b6, 0.6)), { r: 2.9, a: 1.2, s: 0.25, y: -0.4, spin: 1.1 });
    addFloater(new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 0), mat(0x22d3ee, 0.6)), { r: 2.6, a: 3.4, s: 0.3, y: 2.3, spin: 0.9 });
    addFloater(new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.07, 16, 40), mat(0x8b5cf6, 0.55)), { r: 3.0, a: 5.3, s: 0.22, y: 1.0, spin: 0.8 });
    addFloater(new THREE.Mesh(new THREE.TetrahedronGeometry(0.28), mat(0x3b82f6, 0.55)), { r: 2.8, a: 5.9, s: 0.27, y: -2.2, spin: 1.0 });
    addFloater(new THREE.Mesh(new THREE.SphereGeometry(0.14, 24, 24), new THREE.MeshBasicMaterial({ color: 0xf472b6 })), { r: 2.2, a: 0.9, s: 0.5, y: -1.0, spin: 0 });
    addFloater(new THREE.Mesh(new THREE.SphereGeometry(0.1, 24, 24), new THREE.MeshBasicMaterial({ color: 0x22d3ee })), { r: 2.4, a: 3.9, s: 0.45, y: 1.2, spin: 0 });
  
    // thin orbit ring
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.9, 0.012, 12, 160), new THREE.MeshBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: 0.45 }));
    ring.rotation.x = Math.PI / 2.2;
    root.add(ring);
  
    /* ---------- star particles ---------- */
    const N = 1500;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30 - 4;
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const stars = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xaab4ff, size: 0.05, transparent: true, opacity: 0.8 }));
    scene.add(stars);
  
    /* ---------- layout / interaction ---------- */
    let isMobile = false;
    function resize() {
      const w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      isMobile = w < 900;
      root.scale.setScalar(isMobile ? 0.58 : 1);
    }
    window.addEventListener('resize', resize);
    resize();
  
    const mouse = { x: 0, y: 0 };
    window.addEventListener('mousemove', (e) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    });
    window.addEventListener('deviceorientation', (e) => {
      if (e.gamma == null) return;
      mouse.x = Math.max(-1, Math.min(1, e.gamma / 30));
      mouse.y = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
    });
  
    let scrollP = 0;
    window.addEventListener('scroll', () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollP = max > 0 ? window.scrollY / max : 0;
    }, { passive: true });
  
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clock = new THREE.Clock();
    let tx = 0, ty = 0;
  
    function animate() {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const speed = reduce ? 0.1 : 1;
  
      // phone: gentle float, mouse tilt, scroll swivel
      phone.position.y = Math.sin(t * 1.1 * speed) * 0.12;
      phone.rotation.y = -0.32 + mouse.x * 0.35 + Math.sin(scrollP * Math.PI * 2) * 0.45;
      phone.rotation.x = mouse.y * 0.14;
      phone.rotation.z = Math.sin(t * 0.7 * speed) * 0.03;
  
      // floating shapes orbit around the phone
      floaters.forEach((m) => {
        const d = m.userData;
        const a = d.a + t * d.s * speed;
        m.position.set(Math.cos(a) * d.r, d.y + Math.sin(t * 0.9 + d.a) * 0.22 * speed, Math.sin(a) * d.r * 0.55);
        m.rotation.x += 0.006 * d.spin * speed;
        m.rotation.y += 0.009 * d.spin * speed;
      });
      ring.rotation.z = t * 0.15 * speed;
  
      // root drifts as you scroll; sits to the right of the text on desktop
      const baseX = isMobile ? 0 : 3.1;
      const baseY = isMobile ? 2.0 : 0;
      const targetX = baseX * Math.cos(scrollP * Math.PI * 3);
      const targetY = baseY + Math.sin(scrollP * Math.PI * 2) * 0.8;
      tx += (targetX - tx) * 0.05;
      ty += (targetY - ty) * 0.05;
      root.position.set(tx + mouse.x * 0.25, ty - mouse.y * 0.2, 0);
  
      stars.rotation.y = t * 0.015 * speed + scrollP * 0.6;
      stars.rotation.x = scrollP * 0.3;
      camera.position.x += (mouse.x * 0.5 - camera.position.x) * 0.03;
      camera.position.y += (-mouse.y * 0.35 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);
  
      renderer.render(scene, camera);
    }
    animate();
  })();
  
  /* ============ UI BEHAVIOUR ============ */
  (function () {
    const $ = (s, el = document) => el.querySelector(s);
    const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  
    $('#year').textContent = new Date().getFullYear();
  
    // Nav + progress bar
    const nav = $('#nav'), bar = $('#progress');
    function onScroll() {
      nav.classList.toggle('scrolled', window.scrollY > 30);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  
    // Mobile menu
    const burger = $('#burger'), menu = $('#menu');
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      menu.classList.toggle('open');
    });
    $$('#menu a').forEach((a) => a.addEventListener('click', () => {
      burger.classList.remove('open');
      menu.classList.remove('open');
    }));
  
    // Typed text
    const roles = ['beautiful Flutter apps', 'secure banking apps', 'fast POS billing apps', 'clean, scalable code'];
    const el = $('#typed');
    let ri = 0, ci = 0, del = false;
    function type() {
      const word = roles[ri];
      el.textContent = word.slice(0, ci);
      if (!del && ci < word.length) { ci++; setTimeout(type, 70); }
      else if (!del) { del = true; setTimeout(type, 1500); }
      else if (ci > 0) { ci--; setTimeout(type, 35); }
      else { del = false; ri = (ri + 1) % roles.length; setTimeout(type, 300); }
    }
    type();
  
    // Reveal on scroll + counters
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('show');
        const n = $('[data-count]', e.target);
        if (n) countUp(n);
        io.unobserve(e.target);
      });
    }, { threshold: 0.15 });
    $$('.reveal').forEach((r, i) => {
      r.style.transitionDelay = (i % 4) * 90 + 'ms';
      io.observe(r);
    });
  
    function countUp(n) {
      const end = +n.dataset.count, suf = n.dataset.suffix || '';
      let cur = 0;
      const step = () => {
        cur += Math.max(1, end / 30);
        if (cur >= end) { n.textContent = end + suf; return; }
        n.textContent = Math.floor(cur) + suf;
        requestAnimationFrame(step);
      };
      step();
    }
  
    // 3D tilt on cards + cursor glow (desktop only)
    if (window.matchMedia('(hover: hover)').matches) {
      $$('.tilt').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
        });
        card.addEventListener('mouseleave', () => { card.style.transform = ''; });
      });
  
      const glow = $('#glow');
      window.addEventListener('mousemove', (e) => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
      });
    }
  
    // Contact form (Web3Forms; falls back to the email app until an access key is added)
    const form = $('#contactForm'), status = $('#formStatus'), btn = $('#formBtn');
    const MY_EMAIL = 'mohammadmusharafshaik@gmail.com';
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const key = (data.get('access_key') || '').toString();
      status.className = 'form-status';
  
      if (!key || key.startsWith('YOUR_')) {
        const subject = encodeURIComponent('Portfolio message from ' + data.get('name'));
        const body = encodeURIComponent(data.get('message') + '\n\nFrom: ' + data.get('name') + ' (' + data.get('email') + ')');
        status.textContent = 'Opening your email app...';
        window.location.href = 'mailto:' + MY_EMAIL + '?subject=' + subject + '&body=' + body;
        return;
      }
  
      btn.disabled = true;
      btn.textContent = 'Sending...';
      try {
        const res = await fetch(form.action, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: data
        });
        const json = await res.json();
        if (json.success) {
          status.textContent = 'Thanks! Your message was sent. I will reply soon.';
          status.classList.add('ok');
          form.reset();
        } else {
          throw new Error(json.message || 'Failed');
        }
      } catch (err) {
        status.textContent = 'Something went wrong. Please email me directly at ' + MY_EMAIL;
        status.classList.add('err');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Send message';
      }
    });
  })();