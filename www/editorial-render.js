(() => {
  const D = window.NYBC_EDITORIAL_DATA || [];
  if (!D.length) return;
  const q = new URLSearchParams(location.search);
  const type = location.pathname.includes("/podcast/") ? "podcast" : "article";
  const slug = q.get("slug") || D[0].slug;
  const e = D.find((x) => x.slug === slug) || D[0];
  const L = "en";
  const v = e[type][L];
  const $ = (id) => document.getElementById(id);

  document.documentElement.lang = L;
  document.title = v.title + " | Not Your Bible Chat";
  $("title").textContent = v.title;
  $("dek").textContent = v.dek;
  $("kind").textContent = type === "article" ? "Blog" : "Podcast";
  $("readtime").textContent = type === "article" ? "5 min read" : "Editorial script";

  const body = $("bodycopy");
  const items = type === "article" ? v.paras : v.script;
  items.forEach((t) => {
    const p = document.createElement("p");
    p.textContent = t;
    body.append(p);
  });

  if (type === "article") {
    const h = document.createElement("h2");
    h.textContent = "References";
    body.append(h);
    const ul = document.createElement("ul");
    v.refs.forEach(([n, u]) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = u;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = n;
      li.append(a);
      ul.append(li);
    });
    body.append(ul);
  } else {
    const p = document.createElement("p");
    p.className = "note";
    p.textContent = "Script prepared for recording. Audio will be published after production.";
    body.append(p);
  }

  $("back").href = "./";
  $("back").textContent = type === "article" ? "← Back to Blog" : "← Back to Podcast";
})();
