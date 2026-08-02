// TradeFinder demo — front-end logic. Mirrors how the real Next.js app would
// call a Node/PostgreSQL API for categories, tradesperson search, and quote submission.

let currentResults = [];

// ---- Init ----
function init() {
  // Category dropdown
  const catInput = document.getElementById("catInput");
  CATEGORIES.forEach(c => {
    const o = document.createElement("option");
    o.value = c.slug; o.textContent = c.name;
    catInput.appendChild(o);
  });
  // City autocomplete
  const cityList = document.getElementById("cityList");
  CITIES.forEach(city => {
    const o = document.createElement("option");
    o.value = city; cityList.appendChild(o);
  });
  // Popular categories grid
  const grid = document.getElementById("catGrid");
  CATEGORIES.forEach(c => {
    const count = TRADIES.filter(t => t.trade === c.slug).length;
    const tile = document.createElement("div");
    tile.className = "cat-tile";
    tile.onclick = () => { catInput.value = c.slug; runSearch(); };
    tile.innerHTML = `<div class="ic">${c.icon}</div>
      <div class="nm">${c.name}</div>
      <div class="ct">${count} pro${count === 1 ? "" : "s"} listed</div>`;
    grid.appendChild(tile);
  });
}

function catName(slug){ const c = CATEGORIES.find(x=>x.slug===slug); return c?c.name:slug; }
function starStr(r){ const full = Math.round(r); return "★".repeat(full) + "☆".repeat(5-full); }

// ---- Search ----
function runSearch(e) {
  if (e) e.preventDefault();
  const cat = document.getElementById("catInput").value;
  const city = document.getElementById("cityInput").value.trim().toLowerCase();

  currentResults = TRADIES.filter(t => {
    const matchCat = !cat || t.trade === cat;
    const matchCity = !city ||
      t.city.toLowerCase().includes(city) ||
      t.areas.some(a => a.toLowerCase().includes(city));
    return matchCat && matchCity;
  });

  const title = document.getElementById("resultsTitle");
  const label = cat ? catName(cat) : "Tradespeople";
  const where = city ? ` in ${document.getElementById("cityInput").value.trim()}` : "";
  title.textContent = `${currentResults.length} ${label}${where}`;

  document.getElementById("results").hidden = false;
  document.getElementById("popular").hidden = true;
  renderResults();
  document.getElementById("results").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderResults() {
  const sort = document.getElementById("sortSelect").value;
  const list = [...currentResults].sort((a,b) => {
    if (sort === "rating") return b.rating - a.rating;
    if (sort === "reviews") return b.reviews - a.reviews;
    return a.name.localeCompare(b.name);
  });

  const wrap = document.getElementById("cardList");
  const empty = document.getElementById("emptyState");
  wrap.innerHTML = "";
  empty.hidden = list.length > 0;

  list.forEach(t => {
    const chips = t.services.slice(0,3).map(s => `<span class="chip">${s}</span>`).join("");
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-top">
        <div class="avatar" style="background:${t.color}">${t.name.charAt(0)}</div>
        <div class="card-head">
          <h3>${t.name}</h3>
          <div class="meta">${catName(t.trade)} · ${t.city}</div>
          <div class="verified">✔ ID &amp; insurance verified</div>
        </div>
      </div>
      <div class="rating-row">
        <span class="stars">${starStr(t.rating)}</span>
        <b>${t.rating.toFixed(1)}</b>
        <span class="rev">(${t.reviews} reviews)</span>
      </div>
      <div class="card-tag">${t.tagline}</div>
      <div class="chips">${chips}</div>
      <div class="card-foot">
        <button class="btn-ghost" onclick="openProfile(${t.id})">View profile</button>
        <button class="btn-primary" onclick="openQuote(${t.id})">Request quote</button>
      </div>`;
    wrap.appendChild(card);
  });
}

// ---- Profile modal ----
function openProfile(id) {
  const t = TRADIES.find(x => x.id === id);
  const portColors = ["#4a6fa5","#6a8caf","#5a7d8c"];
  const portfolio = t.portfolio.map((p,i) =>
    `<div class="port-item" style="background:linear-gradient(160deg,${t.color},${portColors[i%3]})">${p}</div>`
  ).join("");
  const services = t.services.map(s => `<span class="chip">${s}</span>`).join("");
  const areas = t.areas.map(a => `<span class="chip">${a}</span>`).join("");
  const reviews = t.reviewList.map(r =>
    `<div class="review"><div class="rh"><b>${r.by}</b><span class="stars">${starStr(r.stars)}</span></div><p>${r.text}</p></div>`
  ).join("");

  document.getElementById("profileBody").innerHTML = `
    <div class="p-hero" style="background:linear-gradient(160deg,${t.color},#0d1b2e)">
      <div class="avatar">${t.name.charAt(0)}</div>
      <div>
        <h2>${t.name}</h2>
        <div class="sub">${catName(t.trade)} · ${t.city} · Responds ${t.response}</div>
        <div class="verified" style="color:#8ff0c8">✔ ID &amp; insurance verified</div>
      </div>
    </div>
    <div class="p-body">
      <div class="p-stats">
        <div class="p-stat"><div class="n">${t.rating.toFixed(1)} <span class="stars">${starStr(t.rating)}</span></div><div class="l">${t.reviews} reviews</div></div>
        <div class="p-stat"><div class="n">${t.years} yrs</div><div class="l">Experience</div></div>
        <div class="p-stat"><div class="n">${t.response}</div><div class="l">Response time</div></div>
      </div>
      <p>${t.tagline}</p>
      <h4>Services</h4><div class="p-services">${services}</div>
      <h4>Service areas</h4><div class="p-services">${areas}</div>
      <h4>Recent work</h4><div class="portfolio">${portfolio}</div>
      <h4>Reviews</h4>${reviews}
      <div class="p-cta"><button class="btn-primary" style="width:100%;padding:14px;font-size:16px" onclick="closeModal('profileModal');openQuote(${t.id})">Request a free quote</button></div>
    </div>`;
  openModal("profileModal");
}

// ---- Quote modal ----
function openQuote(id) {
  const t = TRADIES.find(x => x.id === id);
  document.getElementById("quoteBody").innerHTML = `
    <div class="q-head">
      <h2>Request a quote</h2>
      <div class="q-sub">Sending to <b>${t.name}</b> · ${catName(t.trade)}, ${t.city}</div>
    </div>
    <form class="q-form" onsubmit="submitQuote(event, ${t.id})">
      <div><label>Your name</label><input required placeholder="e.g. Jane Smith" /></div>
      <div><label>Job type</label>
        <select required>
          ${t.services.map(s => `<option>${s}</option>`).join("")}
          <option>Something else</option>
        </select>
      </div>
      <div><label>Your postcode / town</label><input required placeholder="e.g. SW11 or Clapham" /></div>
      <div><label>Describe the job</label><textarea required placeholder="Tell them what you need done, and when..."></textarea></div>
      <div><label>Contact (phone or email)</label><input required placeholder="How should they reach you?" /></div>
      <button type="submit" class="btn-primary">Send quote request</button>
    </form>`;
  openModal("quoteModal");
}

function submitQuote(e, id) {
  e.preventDefault();
  const t = TRADIES.find(x => x.id === id);
  document.getElementById("quoteBody").innerHTML = `
    <div class="q-success">
      <div class="ok">✓</div>
      <h2>Quote request sent!</h2>
      <p>${t.name} has received your enquiry and typically responds ${t.response}.
      You'll be notified as soon as they reply.</p>
      <p style="font-size:13px;margin-top:16px">(Demo: in the live platform this creates a quote_request record,
      notifies the tradesperson by email, and opens an in-app message thread.)</p>
      <button class="btn-primary" style="margin-top:20px;padding:12px 28px" onclick="closeModal('quoteModal')">Done</button>
    </div>`;
}

// ---- Helpers ----
function openModal(id){ document.getElementById(id).hidden = false; document.body.style.overflow = "hidden"; }
function closeModal(id){ document.getElementById(id).hidden = true; document.body.style.overflow = ""; }
function go(view){ if(view==="home"){ document.getElementById("results").hidden = true; document.getElementById("popular").hidden = false; window.scrollTo({top:0,behavior:"smooth"});} }
function scrollToSearch(){ document.getElementById("hero").scrollIntoView({behavior:"smooth"}); document.getElementById("catInput").focus(); }

document.addEventListener("keydown", e => { if(e.key==="Escape"){ closeModal("profileModal"); closeModal("quoteModal"); }});
init();
