/* ==========================================================================
   Papers: the only file to edit to add a paper.

   PUBLICATIONS has the same format as assets/js/publications.js on the
   Quantum Correlations Lab website, so entries can be copied between the two.

   type    "journal", "conference", "preprint", "workshop" or "thesis"
   area    "theory", "applications", or both: ["theory", "applications"]
   links   the word before each address becomes the button's text;
           the first address is also used for the title
   Use "…" as an author to shorten a long list.
   "selected" is used only on the lab website and has no effect here.
   ========================================================================== */
const PUBLICATIONS = [
  {
    title: "Online Scheduling for Entanglement Distillation: Learning When to Wait",
    authors: ["P. Promponas", "S. Tserkis", "L. Tassiulas"],
    venue: "arXiv:2611.28373 (2026)",
    year: 2026,
    type: "preprint",
    area: "applications",
    links: { Preprint: "https://arxiv.org/abs/2611.28373" },
  },
  {
    title: "Minimum Toffoli depth for the multi-controlled Toffoli gate via teleportation",
    authors: ["S. Tserkis", "M. Umer", "E. Mastorakis", "D. G. Angelakis"],
    venue: "arXiv:2604.25861 (2026)",
    year: 2026,
    type: "preprint",
    area: "applications",
    links: { Preprint: "https://arxiv.org/abs/2604.25861" },
    selected: true,
  },
  {
    title: "Distributed Quantum Computing in Silicon",
    collaboration: "Photonic Inc.",
    authors: ["F. Afzal", "…", "S. Tserkis", "…", "I. Yoneda"],
    venue: "arXiv:2406.01704 (2024)",
    year: 2024,
    type: "preprint",
    area: "applications",
    links: { Preprint: "https://arxiv.org/abs/2406.01704" },
  },
  {
    title: "Quantum Algorithms for Computational Fluid Dynamics",
    authors: ["M. G. Cecile", "…", "S. Tserkis", "…", "D. Jaksch"],
    venue: "Computation 14, 307 (2026)",
    year: 2026,
    type: "journal",
    area: "applications",
    links: { article: "https://www.mdpi.com/2079-3197/14/12/307" },
  },
  {
    title: "Depth optimization of CNOT ladder circuits",
    authors: ["S. Tserkis", "M. Umer", "D. G. Angelakis"],
    venue: "Physics Letters A 599, 132286 (2026)",
    year: 2026,
    type: "journal",
    area: "applications",
    links: { article: "https://www.sciencedirect.com/science/article/pii/S0375960126009588" },
    selected: true,
  },
  {
    title: "Quantifying total correlations in quantum systems through the Pearson correlation coefficient",
    authors: ["S. Tserkis", "S. M. Assad", "P.-K. Lam", "P. Narang"],
    venue: "Physics Letters A 543, 130432 (2025)",
    year: 2025,
    type: "journal",
    area: "theory",
    links: { article: "https://www.sciencedirect.com/science/article/pii/S0375960125002129" },
  },
  {
    title: "Information back-flow in quantum non-Markovian dynamics and its connection to teleportation",
    authors: ["S. Tserkis", "K. Head-Marsden", "P. Narang"],
    venue: "Physics Letters A 553, 130649 (2025)",
    year: 2025,
    type: "journal",
    area: "theory",
    links: { article: "https://www.sciencedirect.com/science/article/abs/pii/S0375960125004293" },
  },
  {
    title: "Improving Gaussian channel simulation using non-unity gain heralded quantum teleportation",
    authors: ["B. Shajilal", "L.-O. Conlon", "A. Walsh", "S. Tserkis", "J. Zhao", "J. Janousek", "S. Assad", "P.-K. Lam"],
    venue: "Physical Review Applied 22, 054070 (2024)",
    year: 2024,
    type: "journal",
    area: "applications",
    links: { article: "https://journals.aps.org/prapplied/abstract/10.1103/PhysRevApplied.22.054070" },
  },
  {
    title: "Entanglement criterion and strengthened Bell inequalities based on the Pearson correlation",
    authors: ["S. Tserkis", "S. M. Assad", "A. Conti", "M. Z. Win"],
    venue: "Physics Letters A 519, 129635 (2024)",
    year: 2024,
    type: "journal",
    area: "theory",
    links: { article: "https://www.sciencedirect.com/science/article/pii/S0375960124003293" },
    selected: true,
  },
  {
    title: "Simulation of Open Quantum Systems via Low-Depth Convex Unitary Evolutions",
    authors: ["J. Peetz", "S. E. Smart", "S. Tserkis", "P. Narang"],
    venue: "Physical Review Research 6, 023263 (2024)",
    year: 2024,
    type: "journal",
    area: "applications",
    links: { article: "https://journals.aps.org/prresearch/abstract/10.1103/PhysRevResearch.6.023263" },
  },
  {
    title: "Cavity-Mediated Molecular Entanglement and Generation of Non-Classical States of Light",
    authors: ["D. M. Welakuh", "S. Tserkis", "S. E. Smart", "P. Narang"],
    venue: "Journal of Physical Chemistry A 128, 709 (2024)",
    year: 2024,
    type: "journal",
    area: "theory",
    links: { article: "https://pubs.acs.org/doi/10.1021/acs.jpca.3c05779" },
  },
  {
    title: "Quantum-optimal information encoding using noisy passive linear optics",
    authors: ["A. Tanggara", "R. Nair", "S. Assad", "V. Narasimhachar", "S. Tserkis", "J. Thompson", "P.-K. Lam", "M. Gu"],
    venue: "Quantum 8, 1218 (2024)",
    year: 2024,
    type: "journal",
    area: "applications",
    links: { article: "https://quantum-journal.org/papers/q-2024-01-04-1218/" },
  },
  {
    title: "Entanglement purification on quantum networks",
    authors: ["M. Victora", "S. Tserkis", "S. Krastanov", "S. S. de la Cerda", "S. Willis", "P. Narang"],
    venue: "Physical Review Research 5, 033171 (2023)",
    year: 2023,
    type: "journal",
    area: "applications",
    links: { article: "https://journals.aps.org/prresearch/abstract/10.1103/PhysRevResearch.5.033171" },
  },
  {
    title: "Enhancing quantum teleportation efficacy with noiseless linear amplification",
    authors: ["J. Zhao", "H. Jeng", "L. O. Conlon", "S. Tserkis", "B. Shajilal", "K. Liu", "T. C. Ralph", "S. M. Assad", "P.-K. Lam"],
    venue: "Nature Communications 14, 4745 (2023)",
    year: 2023,
    type: "journal",
    area: "applications",
    links: { article: "https://doi.org/10.1038/s41467-023-40438-z" },
  },
  {
    title: "On the equivalence between squeezing and entanglement potential for two-mode Gaussian states",
    authors: ["A. Das", "B. Li", "S. Tserkis", "P. Narang", "P.-K. Lam", "S. M. Assad"],
    venue: "Scientific Reports 13, 11722 (2023)",
    year: 2023,
    type: "journal",
    area: "theory",
    links: { article: "https://www.nature.com/articles/s41598-023-38572-1" },
  },
  {
    title: "Surpassing the repeaterless bound with a photon-number encoded measurement-device-independent quantum key distribution protocol",
    authors: ["Ö. Erkılıç", "L. O. Conlon", "B. Shajilal", "S. Kish", "S. Tserkis", "Y.-S. Kim", "P.-K. Lam", "S. M. Assad"],
    venue: "NPJ Quantum Information 9 (2023)",
    year: 2023,
    type: "journal",
    area: "applications",
    links: { article: "https://www.nature.com/articles/s41534-023-00698-5" },
  },
  {
    title: "Optimal probes for continuous variable quantum illumination",
    authors: ["M. Bradshaw", "L. O. Conlon", "S. Tserkis", "M. Gu", "P.-K. Lam", "S. M. Assad"],
    venue: "Physical Review A 103, 062413 (2021)",
    year: 2021,
    type: "journal",
    area: "applications",
    links: { article: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.103.062413" },
  },
  {
    title: "Maximum entanglement of formation for a two-mode Gaussian state over passive operations",
    authors: ["S. Tserkis", "J. Thompson", "A. P. Lund", "T. C. Ralph", "P.-K. Lam", "M. Gu", "S. M. Assad"],
    venue: "Physical Review A 102, 052418 (2020)",
    year: 2020,
    type: "journal",
    area: "theory",
    links: { article: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.102.052418" },
  },
  {
    title: "Multipartite Gaussian Entanglement of Formation",
    authors: ["S. Onoe", "S. Tserkis", "A. P. Lund", "T. C. Ralph"],
    venue: "Physical Review A 102, 042408 (2020)",
    year: 2020,
    type: "journal",
    area: "theory",
    links: { article: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.102.042408" },
  },
  {
    title: "Switchable bipartite and genuine tripartite entanglement via an optoelectromechanical interface",
    authors: ["C. Jiang", "S. Tserkis", "K. Collins", "S. Onoe", "Y. Li", "L. Tian"],
    venue: "Physical Review A 101, 042320 (2020)",
    year: 2020,
    type: "journal",
    area: "theory",
    links: { article: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.101.042320" },
  },
  {
    title: "Teleportation-based collective attacks in Gaussian quantum key distribution",
    authors: ["S. Tserkis", "N. Hosseinidehaj", "N. Walk", "T. C. Ralph"],
    venue: "Physical Review Research 2, 013208 (2020)",
    year: 2020,
    type: "journal",
    area: "applications",
    links: { article: "https://journals.aps.org/prresearch/abstract/10.1103/PhysRevResearch.2.013208" },
  },
  {
    title: "Tight bounds for private communication over bosonic Gaussian channels based on teleportation simulation with optimal finite resources",
    authors: ["R. Laurenza", "S. Tserkis", "L. Banchi", "S. L. Braunstein", "T. C. Ralph", "S. Pirandola"],
    venue: "Physical Review A 100, 042301 (2019)",
    year: 2019,
    type: "journal",
    area: "applications",
    links: { article: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.100.042301" },
  },
  {
    title: "Quantifying entanglement of formation for two-mode Gaussian states: Analytical expressions for upper and lower bounds and numerical estimation of its exact value",
    authors: ["S. Tserkis", "S. Onoe", "T. C. Ralph"],
    venue: "Physical Review A 99, 052337 (2019)",
    year: 2019,
    type: "journal",
    area: "theory",
    links: { article: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.99.052337" },
  },
  {
    title: "Entanglement properties of a measurement-based entanglement distillation experiment",
    authors: ["H. Jeng", "S. Tserkis", "J. Y. Haw", "H. M. Chrzanowski", "J. Janousek", "T. C. Ralph", "P.-K. Lam", "S. M. Assad"],
    venue: "Physical Review A 99, 042304 (2019)",
    year: 2019,
    type: "journal",
    area: "theory",
    links: { article: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.99.042304" },
  },
  {
    title: "Simulation of Gaussian channels via teleportation and error correction of Gaussian states",
    authors: ["S. Tserkis", "J. Dias", "T. C. Ralph"],
    venue: "Physical Review A 98, 052335 (2018)",
    year: 2018,
    type: "journal",
    area: "applications",
    links: { article: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.98.052335" },
  },
  {
    title: "Quantifying entanglement in two-mode Gaussian states",
    authors: ["S. Tserkis", "T. C. Ralph"],
    venue: "Physical Review A 96, 062338 (2017)",
    year: 2017,
    type: "journal",
    area: "theory",
    links: { article: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.96.062338" },
  },
  {
    title: "Systematic Study of Information Measures, Statistical Complexity and Atomic Structure Properties",
    authors: ["K. Ch. Chatzisavvas", "S. Tserkis", "C. P. Panos", "Ch. C. Moustakidis"],
    venue: "International Journal of Theoretical Physics 54, 1481-1491 (2015)",
    year: 2015,
    type: "journal",
    area: "theory",
    links: { article: "http://link.springer.com/article/10.1007/s10773-014-2345-9" },
  },
  {
    title: "Quantum Tunneling and Information Entropy in a Double Square Well Potential: The Ammonia Molecule",
    authors: ["S. Tserkis", "Ch. C. Moustakidis", "S. E. Massen", "C. P. Panos"],
    venue: "Physics Letters A 378, 497-504 (2014)",
    year: 2014,
    type: "journal",
    area: "theory",
    links: { article: "http://dx.doi.org/10.1016/j.physleta.2013.12.004" },
  },
  {
    title: "Entanglement theory and its applications in Gaussian quantum information",
    authors: ["S. Tserkis"],
    venue: "PhD thesis, The University of Queensland (2020). Supervised by T. C. Ralph and A. P. Lund",
    year: 2020,
    type: "thesis",
    area: ["theory", "applications"],
    links: { repository: "https://espace.library.uq.edu.au/view/UQ:2b6d70e" },
  },
];


/* Nothing below this line needs editing to add a paper
   ========================================================================== */
(function () {
  const ME = 'S. Tserkis';  // shown in bold
  const AREAS = { theory: 'Theory', applications: 'Applications' };
  const TYPES = { journal: 'Journal', conference: 'Conference', preprint: 'Preprint', workshop: 'Workshop', thesis: 'Thesis' };

  const list = document.getElementById('paper-list');
  const count = document.getElementById('paper-count');
  const search = document.getElementById('paper-search');
  const state = { area: 'all', type: 'all' };

  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  }

  // Lets a search for "Erkilic" find "Erkılıç"
  function searchable(text) {
    return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').toLowerCase();
  }

  function authors(paper) {
    const names = paper.authors.map((n) => n === ME ? `<strong>${escapeHtml(n)}</strong>` : escapeHtml(n));
    let text;
    if (paper.authors.includes('…') || names.length < 2) text = names.join(', ');
    else if (names.length === 2) text = names.join(' and ');
    else text = names.slice(0, -1).join(', ') + ', and ' + names[names.length - 1];
    return paper.collaboration ? `${escapeHtml(paper.collaboration)} (${text})` : text;
  }

  function row(paper) {
    const links = Object.entries(paper.links || {});
    const title = escapeHtml(paper.title);
    const link = (url, text) => `<a href="${escapeHtml(url)}" target="_blank" rel="noopener">${text}</a>`;
    return `
      <article class="row row-paper">
        <h3 class="title">${links.length ? link(links[0][1], title) : title}</h3>
        <p class="event">${authors(paper)}</p>
        <p class="place">${escapeHtml(paper.venue)}</p>
        ${links.length ? `<span class="links">${links.map(([name, url]) => link(url, escapeHtml(name))).join('')}</span>` : ''}
      </article>`;
  }

  function show() {
    const query = searchable(search.value.trim());
    const papers = PUBLICATIONS.filter((p) =>
      (state.area === 'all' || [].concat(p.area || []).includes(state.area)) &&
      (state.type === 'all' || p.type === state.type) &&
      searchable([p.title, p.venue, p.collaboration || '', p.authors.join(' ')].join(' ')).includes(query)
    );
    const years = [...new Set(papers.map((p) => p.year))].sort((a, b) => b - a);
    list.innerHTML = years.map((year) => `
      <section class="year">
        <h2 class="label section-head events-head">${year}</h2>
        ${papers.filter((p) => p.year === year).map(row).join('')}
      </section>`).join('') || '<p class="empty">No papers match these filters.</p>';
    count.textContent = papers.length + (papers.length === 1 ? ' paper' : ' papers');
  }

  function chips(name, options) {
    const box = document.querySelector(`[data-filter="${name}"]`);
    box.innerHTML = Object.entries(options).map(([value, text]) =>
      `<button class="chip" type="button" data-value="${value}" aria-pressed="${value === 'all'}">${text}</button>`).join('');
    box.addEventListener('click', (event) => {
      const chip = event.target.closest('.chip');
      if (!chip) return;
      state[name] = chip.dataset.value;
      box.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      show();
    });
  }

  const usedTypes = Object.fromEntries(PUBLICATIONS.map((p) => [p.type, TYPES[p.type]]));
  chips('area', { all: 'All areas', ...AREAS });
  chips('type', { all: 'All types', ...usedTypes });
  search.addEventListener('input', show);
  show();
})();
