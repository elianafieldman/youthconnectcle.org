// Youth Connect CLE: shared script for every page.
// Sheet links live in config.js. You should not need to edit this file.

function $(id) { return document.getElementById(id); }

var SHEET_EVENTS_URL = (typeof EVENTS_CSV_URL !== 'undefined') ? EVENTS_CSV_URL : '';
var SHEET_PRESS_URL = (typeof PRESS_CSV_URL !== 'undefined') ? PRESS_CSV_URL : '';
var SHEET_DIRECTORY_URL = (typeof DIRECTORY_CSV_URL !== 'undefined') ? DIRECTORY_CSV_URL : '';

var EVENTS_STARTER = [
  {
    "date": "2027-01-10",
    "event": "Teen Strength Session with Misfit Wellness",
    "time": "11:00 AM to 12:00 PM",
    "place": "Misfit Wellness, 12617 Larchmere Blvd, Cleveland",
    "link": "https://bit.ly/YCCxMisfit",
    "for": "Teens. About 8 to 10 spots, waitlist if it fills",
    "description": "Bring comfortable workout clothes and a water bottle. Arrive 10 to 15 minutes early for a quick safety and flow overview. Street parking is available.",
    "button": "Register \u2192"
  },
  {
    "date": "2026-10-21",
    "event": "Understanding Addiction from the Inside: Youth Mental Health, Stigma, and Support",
    "time": "12:00 to 1:00 PM (doors open 11:30 AM)",
    "place": "The City Club of Cleveland",
    "link": "https://www.cityclub.org/forums/2026/10/21/understanding-addiction-from-the-inside-youth-mental-health-stigma-and-support",
    "for": "High school students, registration required"
  },
  {
    "date": "2026-10-25",
    "event": "Costumes on the Court",
    "time": "2:30 to 5:00 PM",
    "place": "Judge Jean Murrell Capers Tennis Courts, Rockefeller Park",
    "link": "https://forms.gle/J4bEWq1LoRntpZ1x8",
    "for": "Families with kids 6 and up"
  }
];
var PRESS_STARTER = [
  {
    "outlet": "Signal Cleveland",
    "headline": "From pandemic to purpose: How a high school senior is helping Cleveland teens build connections",
    "date": "",
    "link": "https://signalcleveland.org/how-a-high-school-senior-is-helping-cleveland-teens-rebuild-connections-post-covid/"
  },
  {
    "outlet": "Cleveland Jewish News",
    "headline": "Teen founds Youth Connect Cle as result of capstone project",
    "date": "",
    "link": "https://www.clevelandjewishnews.com/news/local_news/teen-founds-youth-connect-cle-as-result-of-capstone-project/article_4b0444c5-f5f2-46ef-ba15-d331b90b330a.html"
  },
  {
    "outlet": "Cleveland Magazine",
    "headline": "Best of CLE Selections: CLE Daily",
    "date": "",
    "link": "https://clevelandmagazine.com/articles/best-of-cle-selections-cle-daily/"
  }
];
var DIRECTORY_STARTER = "Name,Description,Tag,Website,Opportunity,Show\nAdvantage Cleveland Tennis & Education,Tennis and education programs for Cleveland youth and families.,Individual Sports & Fitness,,,Yes\nA Place 4 Me,Works to prevent and end youth homelessness in Cuyahoga County.,Housing & Basic Needs,https://www.aplace4me.org,,Yes\nBig Brothers Big Sisters of Greater Cleveland,One to one mentoring that matches youth with a caring adult.,Mentorship,https://www.bbbscle.org,,Yes\nCleveland Metroparks Youth Outdoors Fellowship,Outdoor fellowship for teens through Cleveland Metroparks.,Outdoor & Nature,https://www.clevelandmetroparks.com,Internship/Career,Yes\nCleveland Museum of Natural History,Natural history museum with teen nights and science programs.,STEM,https://www.cmnh.org,,Yes\nCleveland Public Theatre,Theatre company that creates new work and offers youth programs.,Performing Arts,https://www.cptonline.org,,Yes\nFirst Tee Cleveland,Youth golf program that teaches life skills and character.,Individual Sports & Fitness,https://www.firstteecleveland.org,,Yes\nGirl Scouts of North East Ohio,Girl Scout troops and programs focused on leadership and community.,Leadership & Civic Engagement,https://www.gsneo.org,,Yes\nHolden Forests & Gardens,Gardens and forests with nature education programs.,Outdoor & Nature,,,Yes\nKaramu House,Historic Black arts center with theatre and performing arts programs.,Performing Arts,https://karamuhouse.org,,Yes\nLake Erie Ink,A writing space for youth with creative writing workshops.,Writing,https://lakeerieink.org,,Yes\nLGBT Community Center of Greater Cleveland,Community center with programs and support for LGBTQ+ youth through QYou.,LGBTQ+,https://www.lgbtcleveland.org,,Yes\nLeading Ladies 4 Life,Mentoring and leadership groups for girls and young women.,Mentorship; Leadership & Civic Engagement,https://leadingladiesempowerment.org,,Yes\nSparrow's Fortune,Creative writing and spoken word workshops for the community.,Writing; Performing Arts,https://www.thesparrowsfortune.com,,Yes\nStandUp For Kids Cleveland,Street outreach and support for homeless and at risk youth up to age 25.,Housing & Basic Needs,https://www.standupforkids.org/cleveland,,Yes\nThe Foundry,Community rowing and sailing center in Cleveland with youth programs.,Outdoor & Nature; Individual Sports & Fitness,https://www.clevelandfoundry.org,,Yes\nUrban League of Greater Cleveland,\"Civil rights organization offering education, jobs, and community programs.\",Racial Justice & Equity; Career & Professional Development,https://www.ulcleveland.org,,Yes\nYMCA of Greater Cleveland,\"Youth sports, swim, leadership, and teen programs across the region.\",Team Sports; Leadership & Civic Engagement,https://www.clevelandymca.org,,Yes\nYouth Opportunities Unlimited,Workforce development with job training and internships for ages 14 to 24.,Career & Professional Development,https://www.youcle.org,Internship/Career,Yes\nYouthServe CLE,Student led service events connecting teens with local nonprofits.,Volunteering & Service; Leadership & Civic Engagement,https://www.youthservecle.org,,Yes\n";

// ===== POPUPS =====
function openPopup() { var p = $('popup-overlay'); if (p) p.classList.add('active'); }
function closePopup() { var p = $('popup-overlay'); if (p) p.classList.remove('active'); }
function openSubmitOrgPopup() { var p = $('submit-org-overlay'); if (p) p.classList.add('active'); }
function closeSubmitOrgPopup() { var p = $('submit-org-overlay'); if (p) p.classList.remove('active'); }

document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeSubmitOrgPopup(); closePopup(); } });
['popup-overlay', 'submit-org-overlay'].forEach(function (id) {
  var el = $(id);
  if (el) el.addEventListener('click', function (e) { if (e.target === el) el.classList.remove('active'); });
});

// Auto-open the email popup shortly after the first page load (once per browser session)
window.addEventListener('load', function () {
  try {
    if (!sessionStorage.getItem('ycc_popup_shown')) {
      setTimeout(function () { openPopup(); sessionStorage.setItem('ycc_popup_shown', 'true'); }, 2500);
    }
  } catch (e) { /* storage blocked: skip the popup */ }
});

// ===== MOBILE MENU =====
(function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.querySelector('nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();

// ===== FORMS (send to Formspree without leaving the page) =====
function wireSignup(formId, onSuccess) {
  var form = $(formId);
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
      .then(function (res) { if (!res.ok) throw new Error('bad response'); onSuccess(); })
      .catch(function () { alert('Something went wrong. Mind trying again in a moment?'); });
  });
}
wireSignup('hero-email-form', function () {
  $('hero-email-form').style.display = 'none';
  $('hero-signup-success').style.display = 'block';
});
wireSignup('popup-email-form', function () {
  $('popup-form-content').style.display = 'none';
  $('popup-success').style.display = 'block';
});
wireSignup('submit-org-form', function () {
  $('submit-org-form-content').style.display = 'none';
  $('submit-org-success').style.display = 'block';
});

// ===== SHEET HELPERS =====
function parseCSV(text) {
  var rows = [], row = [], field = '', inQuotes = false;
  for (var i = 0; i < text.length; i++) {
    var c = text[i];
    if (inQuotes) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') { inQuotes = false; }
      else { field += c; }
    } else if (c === '"') { inQuotes = true; }
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else if (c !== '\r') { field += c; }
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  return rows;
}

function csvToObjects(text) {
  var rows = parseCSV(text).filter(function (r) { return r.some(function (c) { return c.trim() !== ''; }); });
  if (!rows.length) return [];
  var headers = rows[0].map(function (h) { return h.trim().toLowerCase(); });
  return rows.slice(1).map(function (r) {
    var o = {};
    headers.forEach(function (h, i) { if (h) o[h] = (r[i] || '').trim(); });
    return o;
  });
}

function loadSheet(url) {
  return fetch(url + (url.indexOf('?') > -1 ? '&' : '?') + 't=' + Date.now(), { cache: 'no-store' })
    .then(function (res) { if (!res.ok) throw new Error('bad response'); return res.text(); })
    .then(csvToObjects);
}

// Only plain web links are allowed; anything else (javascript:, mailto:, blanks, [placeholders]) is dropped.
function safeUrl(u) {
  var t = (u || '').trim();
  if (!t || t.charAt(0) === '[') return '';
  if (!/^[a-z][a-z0-9+.-]*:/i.test(t)) t = 'https://' + t;
  try {
    var parsed = new URL(t);
    return (parsed.protocol === 'http:' || parsed.protocol === 'https:') ? parsed.href : '';
  } catch (e) { return ''; }
}

function isPlaceholder(t) { return !t || t.charAt(0) === '['; }

// ===== EVENTS (tab columns: Date, Event, Time, Place, Link, For) =====
function parseEventDate(str) {
  var t = (str || '').trim();
  var iso = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(t);
  var d = iso ? new Date(+iso[1], +iso[2] - 1, +iso[3]) : new Date(t);
  return isNaN(d.getTime()) ? null : d;
}

function showScheduleEmpty(message) {
  var list = $('schedule-list');
  list.innerHTML = '';
  var box = document.createElement('div');
  box.className = 'schedule-empty';
  box.appendChild(document.createTextNode(message));
  box.appendChild(document.createElement('br'));
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = 'Join the email list';
  btn.addEventListener('click', openPopup);
  box.appendChild(btn);
  list.appendChild(box);
}

function renderSchedule(items) {
  var list = $('schedule-list');
  var limit = parseInt(list.getAttribute('data-limit') || '0', 10);
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var events = items.map(function (ev) {
    return { date: parseEventDate(ev.date), title: ev.event, time: ev.time, place: ev.place, link: safeUrl(ev.link), who: ev['for'], desc: ev.description, btn: ev.button };
  }).filter(function (ev) { return ev.date && ev.title && ev.date >= today; })
    .sort(function (a, b) { return a.date - b.date; });
  if (limit > 0) events = events.slice(0, limit);

  if (!events.length) return showScheduleEmpty('New events are coming soon. Join the email list and we will tell you first.');

  list.innerHTML = '';
  events.forEach(function (ev) {
    var item = document.createElement('div');
    item.className = 'schedule-item';

    var dateBox = document.createElement('div');
    dateBox.className = 'schedule-date';
    var m = document.createElement('span'); m.className = 'schedule-month';
    m.textContent = ev.date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
    var d = document.createElement('span'); d.className = 'schedule-day';
    d.textContent = ev.date.getDate();
    dateBox.appendChild(m); dateBox.appendChild(d);

    var info = document.createElement('div');
    info.className = 'schedule-info';
    var title = document.createElement('div'); title.className = 'schedule-title'; title.textContent = ev.title;
    info.appendChild(title);
    var meta = [ev.time, ev.place].filter(Boolean).join(' \u2022 ');
    if (meta) { var mm = document.createElement('div'); mm.className = 'schedule-meta'; mm.textContent = meta; info.appendChild(mm); }
    if (ev.desc) { var dd = document.createElement('div'); dd.className = 'schedule-desc'; dd.textContent = ev.desc; info.appendChild(dd); }
    if (ev.who) { var f = document.createElement('div'); f.className = 'schedule-for'; f.textContent = ev.who; info.appendChild(f); }

    item.appendChild(dateBox); item.appendChild(info);
    if (ev.link) {
      var a = document.createElement('a');
      a.className = 'schedule-link'; a.href = ev.link; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = ev.btn ? ev.btn : 'Details \u2192';
      item.appendChild(a);
    }
    list.appendChild(item);
  });
}

if ($('schedule-list')) {
  if (!SHEET_EVENTS_URL) {
    renderSchedule(EVENTS_STARTER);
  } else {
    loadSheet(SHEET_EVENTS_URL).then(renderSchedule)
      .catch(function () { showScheduleEmpty('We could not load events right now. Join the email list and we will keep you posted.'); });
  }
}

// ===== PRESS (tab columns: Outlet, Headline, Date, Link) =====
function renderPress(items) {
  var list = $('press-list');
  var rows = items.map(function (x) { return { outlet: x.outlet, headline: x.headline, date: x.date, link: safeUrl(x.link) }; })
    .filter(function (x) { return x.headline && x.link; });
  list.innerHTML = '';
  if (!rows.length) {
    var empty = document.createElement('div');
    empty.className = 'schedule-empty';
    empty.textContent = 'Press coverage is coming soon.';
    list.appendChild(empty);
    return;
  }
  rows.forEach(function (x) {
    var a = document.createElement('a');
    a.className = 'press-item'; a.href = x.link; a.target = '_blank'; a.rel = 'noopener';
    var top = document.createElement('div'); top.className = 'press-outlet';
    top.textContent = x.outlet || 'Press';
    if (x.date) { var dt = document.createElement('span'); dt.className = 'press-date'; dt.textContent = '  ' + x.date; top.appendChild(dt); }
    var h = document.createElement('div'); h.className = 'press-headline'; h.textContent = x.headline;
    var r = document.createElement('span'); r.className = 'press-read'; r.textContent = 'Read the article \u2192';
    a.appendChild(top); a.appendChild(h); a.appendChild(r);
    list.appendChild(a);
  });
}

if ($('press-list')) {
  if (!SHEET_PRESS_URL) {
    renderPress(PRESS_STARTER);
  } else {
    loadSheet(SHEET_PRESS_URL).then(renderPress).catch(function () { renderPress(PRESS_STARTER); });
  }
}

// ===== ORG DIRECTORY (tab columns: Name, Description, Tag, Website, Opportunity, Show) =====
// Only rows with Show = Yes appear. Put several tags in one cell by separating them with semicolons.
var TAG_COLORS = {
  'writing': '#F7DE8F', 'performing arts': '#F2A9A0', 'music': '#E9B5D6', 'visual arts': '#F5C98A',
  'lgbtq+': '#C9A6E0', 'outdoor & nature': '#9CC5A8', 'individual sports & fitness': '#E9A57F',
  'team sports': '#9EC1E0', 'mentorship': '#D8B48A', 'volunteering & service': '#BFD8A5',
  'health & wellbeing': '#E8B9B9', 'racial justice & equity': '#B4593A', 'entrepreneurship': '#F2D16B',
  'career & professional development': '#7FA3BA', 'academic support': '#AEBBEA',
  'leadership & civic engagement': '#5FA0B8', 'faith-based': '#E3D2B8', 'stem': '#86D3CB',
  'housing & basic needs': '#A8B5C4'
};
var FALLBACK_COLORS = ['#F4B6C2', '#B7E4C7', '#FFD6A5', '#CDB4DB', '#A0C4FF', '#E6E6A1', '#BDE0FE', '#FFC6FF'];

function tagColor(tag) {
  var key = tag.toLowerCase();
  if (TAG_COLORS[key]) return TAG_COLORS[key];
  var h = 0;
  for (var i = 0; i < key.length; i++) { h = (h * 31 + key.charCodeAt(i)) >>> 0; }
  return FALLBACK_COLORS[h % FALLBACK_COLORS.length];
}
function relLum(hex) {
  var c = hex.replace('#', '');
  var v = [0, 2, 4].map(function (i) {
    var x = parseInt(c.substr(i, 2), 16) / 255;
    return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
}
function textOn(hex) {
  var l = relLum(hex);
  var withInk = (l + 0.05) / (relLum('#2B3A45') + 0.05);
  var withWhite = 1.05 / (l + 0.05);
  return withInk >= withWhite ? '#2B3A45' : '#FFFFFF';
}
function makeChip(label, color, asButton) {
  var el = document.createElement(asButton ? 'button' : 'span');
  if (asButton) el.type = 'button';
  el.className = 'tag-chip';
  el.textContent = label;
  el.style.background = color;
  el.style.color = textOn(color);
  return el;
}

var dirOrgs = [];
var dirTagFilter = '';
var dirOppFilter = false;
var dirQuery = '';

function sortKey(name) { return name.toLowerCase().replace(/^the\s+/, '').replace(/[^a-z0-9 ]/g, ''); }

function setDirectory(objs) {
  var hasShowColumn = objs.length && Object.prototype.hasOwnProperty.call(objs[0], 'show');
  dirOrgs = objs.filter(function (o) {
    if (!o.name) return false;
    return hasShowColumn ? /^(yes|y|true|x|1)$/i.test(o.show || '') : true;
  }).map(function (o) {
    var tags = (o.tag || '').split(/[;|]/).map(function (t) { return t.trim(); }).filter(function (t) { return t && t.charAt(0) !== '['; });
    return {
      name: o.name,
      desc: isPlaceholder(o.description) ? '' : o.description,
      tags: tags,
      url: safeUrl(o.website),
      opp: isPlaceholder(o.opportunity) ? '' : o.opportunity.replace(/\s*\/\s*/g, ' / ')
    };
  }).sort(function (a, b) { return sortKey(a.name).localeCompare(sortKey(b.name)); });
  buildLegend();
  renderDirectory();
}

function buildLegend() {
  var legend = $('tag-legend');
  legend.innerHTML = '';
  var seen = {};
  dirOrgs.forEach(function (o) { o.tags.forEach(function (t) { if (!seen[t.toLowerCase()]) seen[t.toLowerCase()] = t; }); });
  var keys = Object.keys(seen).sort();
  legend.classList.toggle('filtering', !!(dirTagFilter || dirOppFilter));

  if (dirOrgs.some(function (o) { return o.opp; })) {
    var b = makeChip('Internships & careers', '#2B3A45', true);
    b.classList.add('opp');
    b.setAttribute('aria-pressed', dirOppFilter ? 'true' : 'false');
    if (dirOppFilter) b.classList.add('active');
    b.addEventListener('click', function () { dirOppFilter = !dirOppFilter; buildLegend(); renderDirectory(); });
    legend.appendChild(b);
  }
  keys.forEach(function (k) {
    var chip = makeChip(seen[k], tagColor(seen[k]), true);
    chip.setAttribute('aria-pressed', dirTagFilter === k ? 'true' : 'false');
    if (dirTagFilter === k) chip.classList.add('active');
    chip.addEventListener('click', function () { dirTagFilter = (dirTagFilter === k) ? '' : k; buildLegend(); renderDirectory(); });
    legend.appendChild(chip);
  });
  if (dirTagFilter || dirOppFilter) {
    var c = document.createElement('button');
    c.type = 'button'; c.className = 'tag-clear'; c.textContent = 'Clear filter';
    c.addEventListener('click', function () { dirTagFilter = ''; dirOppFilter = false; buildLegend(); renderDirectory(); });
    legend.appendChild(c);
  }
}

function renderDirectory() {
  var list = $('directory-list');
  var count = $('directory-count');
  var q = dirQuery.trim().toLowerCase();
  var shown = dirOrgs.filter(function (o) {
    if (dirOppFilter && !o.opp) return false;
    if (dirTagFilter && !o.tags.some(function (t) { return t.toLowerCase() === dirTagFilter; })) return false;
    if (q) {
      var hay = (o.name + ' ' + o.desc + ' ' + o.tags.join(' ')).toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  });
  list.innerHTML = '';
  count.textContent = shown.length + (shown.length === 1 ? ' organization' : ' organizations');
  if (!shown.length) {
    var empty = document.createElement('div');
    empty.className = 'directory-empty';
    empty.appendChild(document.createTextNode('No orgs match that yet. Know one we should add? '));
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = 'Submit it here.';
    b.addEventListener('click', openSubmitOrgPopup);
    empty.appendChild(b);
    list.appendChild(empty);
    return;
  }
  var lastLetter = '';
  shown.forEach(function (o) {
    var first = sortKey(o.name).charAt(0).toUpperCase();
    var letter = /[A-Z]/.test(first) ? first : '#';
    if (letter !== lastLetter) {
      var hd = document.createElement('div');
      hd.className = 'directory-letter-heading'; hd.textContent = letter;
      list.appendChild(hd);
      lastLetter = letter;
    }
    var item = document.createElement('div');
    item.className = 'directory-item';
    var nameEl;
    if (o.url) { nameEl = document.createElement('a'); nameEl.href = o.url; nameEl.target = '_blank'; nameEl.rel = 'noopener'; }
    else { nameEl = document.createElement('div'); }
    nameEl.className = 'directory-item-name';
    nameEl.textContent = o.name;
    item.appendChild(nameEl);
    if (o.desc) { var d = document.createElement('div'); d.className = 'directory-item-desc'; d.textContent = o.desc; item.appendChild(d); }
    if (o.tags.length || o.opp) {
      var row = document.createElement('div'); row.className = 'directory-item-tags';
      if (o.opp) { var oc = makeChip(o.opp, '#2B3A45', false); oc.classList.add('opp'); row.appendChild(oc); }
      o.tags.forEach(function (t) { row.appendChild(makeChip(t, tagColor(t), false)); });
      item.appendChild(row);
    }
    list.appendChild(item);
  });
}

if ($('directory-list')) {
  $('directory-search').addEventListener('input', function (e) { dirQuery = e.target.value; renderDirectory(); });
  if (!SHEET_DIRECTORY_URL) {
    setDirectory(csvToObjects(DIRECTORY_STARTER));
  } else {
    loadSheet(SHEET_DIRECTORY_URL).then(setDirectory).catch(function () { setDirectory(csvToObjects(DIRECTORY_STARTER)); });
  }
}

// ===== FADE-IN ON SCROLL =====
var fadeObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) { if (entry.isIntersecting) entry.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-up').forEach(function (el) { fadeObserver.observe(el); });
