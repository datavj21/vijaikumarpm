{
  const q = document.getElementById('q');
  const list = document.getElementById('results');
  const found = document.getElementById('found');
  const index = fetch(q.dataset.index).then(r => r.json());

  const run = async () => {
    const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    let pages;
    try { pages = await index; } catch { found.textContent = "Search couldn't load. Reload the page to try again."; return; }
    const hits = !words.length ? [] : pages
      .map(p => {
        const title = p.title.toLowerCase();
        const all = `${title} ${p.description} ${p.text}`.toLowerCase();
        return { p, score: words.every(w => all.includes(w)) ? 1 + words.filter(w => title.includes(w)).length : 0 };
      })
      .filter(h => h.score).sort((a, b) => b.score - a.score);
    found.textContent = words.length ? (hits.length ? `${hits.length} found` : 'Nothing matches. Try a single, broader word.') : '';
    list.replaceChildren(...hits.map(({ p }) => {
      const li = document.createElement('li'), h = document.createElement('h3'), a = document.createElement('a'), d = document.createElement('p');
      a.href = p.url; a.textContent = p.title; d.textContent = p.description;
      h.append(a); li.append(h, d);
      return li;
    }));
  };
  q.addEventListener('input', run);
}
