(function () {
  const c = document.getElementById("bgParticles");
  if (c) {
    const ctx = c.getContext("2d");
    let w, h, particles = [];
    const COUNT = 70;
    const COLORS = ["#a855f7", "#6366f1", "#ec4899", "#38bdf8", "#fbbf24"];
    function resize() { w = c.width = window.innerWidth; h = c.height = window.innerHeight; }
    window.addEventListener("resize", resize);
    resize();
    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2 + 0.5,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: Math.random() * 0.5 + 0.2
      });
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }
    draw();
  }

  const els = document.querySelectorAll("section, .card, .chat-shell, .brand-card");
  els.forEach((el) => el.classList.add("reveal"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
  } else {
    els.forEach((el) => el.classList.add("visible"));
  }

  window.DAILY_SURPRISE_CONFIG = {
    lang: "ro",
    dataUrl: "./gandul-zilei.json",
    storageKey: "nybc_daily_surprise_v1",
    editUrl: "https://github.com/not-your-church-org/not-your-bible-chat/edit/main/www/gandul-zilei.json"
  };
})();
