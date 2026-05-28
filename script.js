
const POSTS = [
  {
    id: 1,
    tag: "Science",
    title: "The Hidden Lives of Deep-Sea Creatures Nobody Has Named Yet",
    excerpt: "Oceanographers estimate over two million species lurk in the aphotic zone — fewer than 5% have been formally catalogued. A new submersible fleet is changing that, fast.",
    author: "Priya Nair",
    authorInitials: "PN",
    date: "May 28, 2026",
    readTime: "8 min read",
    featured: true,
    stats: [{ num: "2M+", label: "Unnamed species estimated" }, { num: "5%", label: "Currently catalogued" }, { num: "4km", label: "Deepest dive recorded" }],
    body: `<p>Three kilometres below the Pacific's surface, where sunlight has never reached and pressure would crush an unprotected human in seconds, something is waving its bioluminescent lure at a camera no bigger than a shoebox.</p>
<h2>A census in the dark</h2>
<p>The Census of Marine Life, concluded in 2010, identified roughly 250,000 known marine species. But that project's own scientists acknowledged they had barely scratched the surface of the deep ocean's diversity. Modern eDNA sampling — straining seawater for flecks of shed genetic material — has since revealed that conventional trawling and ROV surveys missed the vast majority of organisms in any given column of water.</p>
<blockquote>We keep finding things that don't fit any box we've drawn. Last month we pulled footage of something gelatinous, three metres long, moving in a spiral. We have no idea what it is. — Dr. Amara Osei, Monterey Bay Aquarium Research Institute</blockquote>
<p>The new submersible programme, funded jointly by the European Research Council and a consortium of Pacific-rim universities, deploys a swarm of autonomous vehicles that can loiter at depth for weeks, capturing HD footage and physical samples without the astronomical cost of crewed dives.</p>
<h2>Why naming matters</h2>
<p>Taxonomy feels like a bookkeeping exercise until you realise that a species without a formal description has no legal protection under international conservation law. Unnamed animals cannot be listed as endangered. Their habitats cannot be designated as sensitive. In the rush to permit deep-sea mining — a multi-billion-dollar industry angling at polymetallic nodule fields across the Clarion-Clipperton Zone — this is not a theoretical concern.</p>
<p>The race to name, therefore, is also a race to protect. And for the first time in decades, the tools available to taxonomists are rising to meet the challenge.</p>`
  },
  {
    id: 2,
    tag: "Technology",
    title: "Why Your Next Computer Might Smell Like a Library",
    excerpt: "Paper-based circuits are moving from university labs to consumer devices. They're biodegradable, cheap, and surprisingly powerful.",
    author: "Marcus Webb",
    authorInitials: "MW",
    date: "May 27, 2026",
    readTime: "5 min read",
    featured: false,
    body: `<p>For the last seventy years, silicon has been the substrate of choice for computing. It's fast, well-understood, and scales beautifully. It is also, once bonded with dopants and encased in epoxy resin, essentially immortal — which is precisely the problem.</p>
<p>Researchers at ETH Zürich and the Georgia Institute of Technology have published results this month showing paper-based transistors capable of switching speeds competitive with early-2000s silicon logic — fast enough for environmental sensors, medical patches, and low-bandwidth IoT devices.</p>
<blockquote>The goal isn't to replace your GPU. It's to replace the hundred million single-use sensors we throw away every year. — Prof. Lena Kauffmann, ETH Zürich</blockquote>
<p>The devices are screen-printed — essentially a highly sophisticated form of inkjet printing — and decompose in soil within six months, leaving behind only trace amounts of silver. If production can be scaled, the environmental arithmetic is compelling.</p>`
  },
  {
    id: 3,
    tag: "Culture",
    title: "The Vinyl Revival Was Never Really About Sound Quality",
    excerpt: "Sales of physical records have outpaced CDs for the sixth consecutive year. Audiophiles will tell you it's the warmth. Sociologists have a more interesting theory.",
    author: "Simone Adler",
    authorInitials: "SA",
    date: "May 26, 2026",
    readTime: "6 min read",
    featured: false,
    body: `<p>A record demands a ritual. You pull it from its sleeve — carefully, two fingers at the edges — lower the needle, and commit. You cannot skip tracks without crossing the room. You cannot shuffle. The album plays in the order the artist intended, side A then side B, and when it ends there's a soft pop-pop-pop to remind you to get up.</p>
<p>This is not accidental. Vinyl devotees will tell you the medium sounds warmer, richer, more alive. And it does — if you have a high-end cartridge, a well-calibrated turntable, and a pressings sourced from the original master tapes. For most listeners, on most equipment, ABX double-blind tests consistently show no preference over lossless digital.</p>
<h2>The ritual hypothesis</h2>
<p>What people are actually buying, argues Dr. Helena Moss of the Centre for Cultural Studies at UCL, is a form of secular ritual. In a world of frictionless consumption — swipe, tap, play — the deliberateness of handling vinyl creates a psychological frame. You are about to listen. Not half-listen while scrolling. Listen.</p>
<blockquote>Every medium encodes a behaviour. Streaming encoded distraction. Vinyl encodes attention. — Dr. Helena Moss</blockquote>
<p>The data supports this. A 2025 survey of 4,000 regular vinyl buyers found that 71% reported listening to albums all the way through — compared to 12% of their streaming sessions. Whether the medium causes the behaviour or attracts people who already prefer it is a question for future research.</p>`
  },
  {
    id: 4,
    tag: "Opinion",
    title: "The Case Against Productivity Culture (From Someone Who Loved It)",
    excerpt: "I tracked every hour of my day for two years. Here's what the spreadsheet couldn't capture.",
    author: "James Okafor",
    authorInitials: "JO",
    date: "May 25, 2026",
    readTime: "7 min read",
    featured: false,
    body: `<p>I was a convert. I had the colour-coded time-blocking, the weekly reviews, the rolling 90-day goal reviews, the carefully tended Notion workspace that had begun to resemble a second brain and occasionally felt like a second job. For roughly twenty-four months, I could tell you, down to fifteen-minute increments, how every waking hour had been spent.</p>
<p>The system worked, in the narrow sense that it promised to work. I finished more projects. I was rarely late. My inbox approached and occasionally touched zero. And yet something had gone wrong in a way that no metric could surface, because the metric I hadn't been tracking was the one that mattered most: whether I was actually enjoying any of it.</p>
<h2>The optimisation trap</h2>
<p>Productivity culture sells itself as neutral tooling — just a system to get more done. But systems are never neutral. They encode values. The value encoded in most productivity frameworks is throughput: more output per unit time. That's a reasonable goal for a factory. It is a quietly corrosive one for a life.</p>
<blockquote>The question isn't whether you're being productive. It's whether the things you're producing matter to you. — my therapist, eventually</blockquote>
<p>I'm not arguing for idleness. I'm arguing that the unstructured afternoon, the conversation that goes nowhere useful, the book you read without taking notes — these aren't failures of optimisation. They're the substrate on which a life worth optimising for is actually built.</p>`
  },
  {
    id: 5,
    tag: "History",
    title: "The Forgotten Plague That Reshaped Medieval Trade Routes",
    excerpt: "Before the Black Death, a slower pandemic rewired Eurasian commerce in ways historians are only now piecing together.",
    author: "Yuki Tanaka",
    authorInitials: "YT",
    date: "May 24, 2026",
    readTime: "9 min read",
    featured: false,
    body: `<p>Most people know the Black Death — the mid-14th century epidemic of bubonic plague that killed between 30 and 60 percent of Europe's population. Fewer know about the Plague of Justinian, which struck the Mediterranean world eight centuries earlier and may have been just as transformative.</p>
<p>But a growing body of historical and palaeogenomic evidence points to a third, less well-documented event: a slow-burning epidemic in the late 9th and early 10th centuries that, over roughly four decades, fundamentally altered which cities mattered on the Silk Road.</p>
<h2>Following the silence</h2>
<p>The evidence is largely negative — an absence of records, a gap in archaeological layers, a sudden silence in merchant correspondence from certain cities. The historian's challenge is precisely that the people best positioned to document the disruption were among the first to stop writing.</p>
<p>New computational analysis of surviving tax records and cargo manifests from the Abbasid Caliphate suggests that the commercial volume passing through several major Central Asian entrepôts dropped by over 40% between approximately 890 and 930 CE — far more than could be explained by political instability alone.</p>`
  },
  {
    id: 6,
    tag: "Technology",
    title: "Learning to Trust a Machine That Admits It Doesn't Know",
    excerpt: "The most important feature in modern AI systems isn't accuracy. It's calibrated uncertainty.",
    author: "Rahel Haile",
    authorInitials: "RH",
    date: "May 23, 2026",
    readTime: "6 min read",
    featured: false,
    body: `<p>There is a particular kind of confidence that makes you deeply uneasy — the confidence of someone who doesn't know what they don't know. Doctors encounter it in patients who've spent three hours on WebMD. Lawyers encounter it in clients who've watched legal dramas. And for years, anyone who worked closely with AI systems encountered it constantly: outputs delivered with breezy certainty that bore no relationship to how reliable they actually were.</p>
<p>Something has shifted. The most capable AI systems available today are, for the first time, meaningfully better at knowing when they're uncertain — and at communicating that uncertainty in ways that are actually useful to the humans relying on them.</p>
<h2>Calibration versus accuracy</h2>
<p>Accuracy and calibration are related but distinct properties. An accurate system gets the right answer most of the time. A calibrated system knows when it's likely to be wrong. A highly accurate but poorly calibrated system is in some ways more dangerous than a less accurate one, because it offers no signal about when to apply human oversight.</p>
<blockquote>The goal isn't a system that's right more often. It's a system that tells you when to double-check. — Dr. Sunita Patel, AI Safety Institute</blockquote>`
  },
  {
    id: 7,
    tag: "Culture",
    title: "Architecture That Grew From the Ground Up",
    excerpt: "A new generation of earthen buildings is challenging concrete's century-long dominance — and winning awards doing it.",
    author: "Simone Adler",
    authorInitials: "SA",
    date: "May 22, 2026",
    readTime: "4 min read",
    featured: false,
    body: `<p>Concrete is extraordinary. It is also responsible for approximately 8% of global CO₂ emissions, a figure that has proven remarkably resistant to reduction despite decades of engineering effort. The material's dominance in modern construction is so complete that alternatives can seem almost quaint — mud bricks belong to antiquity, not to a world building 80-storey towers.</p>
<p>And yet. In Lyon, a multi-family residential complex completed last year uses load-bearing rammed-earth walls that are seismically certified to the same standard as reinforced concrete. In Bangalore, a school built for 400 students uses compressed earth blocks manufactured on-site from excavation spoil — the soil dug out to lay the foundations became the building itself.</p>
<h2>The embodied carbon argument</h2>
<p>Modern earthen construction advocates make a straightforward economic argument: when you account for the full carbon cost of a material — extraction, processing, transport, and manufacture, not just operational energy — rammed earth comes out dramatically ahead of concrete. On one lifecycle analysis, a rammed-earth wall carries roughly 1/30th the embodied carbon of its concrete equivalent.</p>`
  },
  {
    id: 8,
    tag: "Science",
    title: "Rewilding the Sky: What Happens When You Reintroduce Apex Predators",
    excerpt: "The return of lynx to the Scottish Highlands has upended decades of ecological assumptions. The effects reach all the way down to the soil.",
    author: "Priya Nair",
    authorInitials: "PN",
    date: "May 21, 2026",
    readTime: "7 min read",
    featured: false,
    body: `<p>In 2024, after four hundred years of absence, the Eurasian lynx was reintroduced to three sites in the Scottish Highlands. The programme had been controversial — farmers worried about livestock predation, ecologists worried about unintended consequences, and politicians worried about everything at once. Two years on, the results are illuminating in ways nobody quite predicted.</p>
<p>The lynx, it turns out, hunts primarily roe deer. Roe deer browse heavily on young tree shoots, particularly in riparian areas — the strips of woodland alongside rivers and streams. With lynx present, roe deer behaviour has changed: they avoid dense vegetation along waterways, where an ambush predator has the advantage. In those areas, for the first time in living memory, young trees are surviving long enough to grow.</p>
<h2>The trophic cascade</h2>
<p>This is textbook trophic cascade — the indirect effects that ripple through an ecosystem when you change the behaviour of a species partway up the food chain. The classic example is the reintroduction of wolves to Yellowstone, which changed elk grazing patterns, which allowed riverbank vegetation to recover, which stabilised stream banks, which altered water temperature, which affected fish populations. The wolves, indirectly, changed the rivers.</p>
<blockquote>Apex predators are ecological engineers. They build habitat just by being present and making everything below them nervous. — Dr. Fiona MacLeod, University of Edinburgh</blockquote>`
  }
];

let activeTag = 'all';
let searchQuery = '';

function initials(name) {
  return name.split(' ').map(w => w[0]).join('').toUpperCase();
}

function renderHero(post) {
  const section = document.getElementById('heroSection');
  section.innerHTML = `
    <div class="hero">
      <div class="hero-content">
        <div class="hero-kicker">${post.tag}</div>
        <h1 class="hero-title">${post.title.replace(/(Yet|Nobody|Smell|Warmer|Quality|Sound)/, '<em>$1</em>')}</h1>
        <p class="hero-excerpt">${post.excerpt}</p>
        <div class="hero-meta">
          <span class="author">
            <span class="avatar">${post.authorInitials}</span>
            ${post.author}
          </span>
          <span class="dot">·</span>
          <span class="date">${post.date}</span>
          <span class="dot">·</span>
          <span>${post.readTime}</span>
        </div>
        <button class="read-btn" onclick="openPost(${post.id})">
          Read article
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 8h10M9 4l4 4-4 4"/>
          </svg>
        </button>
      </div>
    </div>`;
}

function renderPosts() {
  const grid = document.getElementById('postsGrid');
  const count = document.getElementById('postCount');
  const remaining = POSTS.slice(1);

  const filtered = remaining.filter(p => {
    const tagMatch = activeTag === 'all' || p.tag === activeTag;
    const q = searchQuery.toLowerCase();
    const textMatch = !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q) || p.tag.toLowerCase().includes(q) || p.author.toLowerCase().includes(q);
    return tagMatch && textMatch;
  });

  count.textContent = `${filtered.length} article${filtered.length !== 1 ? 's' : ''}`;

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty"><strong>Nothing found</strong>Try a different tag or search term.</div>`;
    return;
  }

  grid.innerHTML = filtered.map((p, i) => `
    <article class="post-card" style="animation-delay:${0.05 * i}s" onclick="openPost(${p.id})" tabindex="0" role="button" aria-label="Read: ${p.title}">
      <span class="card-tag">${p.tag}</span>
      <h3 class="card-title">${p.title}</h3>
      <p class="card-excerpt">${p.excerpt}</p>
      <div class="card-footer">
        <span class="card-avatar">${p.authorInitials}</span>
        <span class="card-author">${p.author}</span>
        <span class="card-sep">·</span>
        <span>${p.date}</span>
        <span class="card-read-time">${p.readTime}</span>
        <span class="card-arrow">→</span>
      </div>
    </article>`).join('');
}

function openPost(id) {
  const post = POSTS.find(p => p.id === id);
  if (!post) return;
  document.getElementById('modalTag').textContent = post.tag;
  document.getElementById('modalTitle').textContent = post.title;
  document.getElementById('modalMeta').innerHTML = `
    <span style="display:flex;align-items:center;gap:6px;">
      <span style="width:28px;height:28px;border-radius:50%;background:#ede9e2;display:flex;align-items:center;justify-content:center;font-size:0.65rem;font-weight:700;color:#6b6560;">${post.authorInitials}</span>
      <strong>${post.author}</strong>
    </span>
    <span style="color:#b8b2ac;">·</span>
    <span>${post.date}</span>
    <span style="color:#b8b2ac;">·</span>
    <span>${post.readTime}</span>`;
  document.getElementById('modalBody').innerHTML = post.body;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeModal();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

document.querySelectorAll('.tag-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tag-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeTag = btn.dataset.tag;
    renderPosts();
  });
});

document.getElementById('searchInput').addEventListener('input', e => {
  searchQuery = e.target.value;
  renderPosts();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.classList.contains('post-card')) {
    e.target.click();
  }
});

renderHero(POSTS[0]);
renderPosts();
