(function(){
'use strict';
var EMAIL = 'vsharathreddy8@gmail.com';
var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.getElementById('yr').textContent = new Date().getFullYear();
requestAnimationFrame(function(){ document.body.classList.add('up'); });

/* ── cursor: visible without changing the content underneath ── */
if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduced) {
  var cd = document.getElementById('cd'), cr = document.getElementById('cr'), lbl = cr.querySelector('span');
  var mx = innerWidth/2, my = innerHeight/2, x = mx, y = my;
  var SEL = 'a,button,input,textarea,select,[data-c]';
  document.body.classList.add('cursor-on','cursor-away');

  addEventListener('pointermove', function(e){
    mx = e.clientX; my = e.clientY;
    cd.style.transform = 'translate(' + mx + 'px,' + my + 'px)';
    document.body.classList.add('cursor-ready');
    document.body.classList.remove('cursor-away');
  }, {passive:true});
  addEventListener('pointerleave', function(){ document.body.classList.add('cursor-away'); });
  addEventListener('pointerenter', function(){ document.body.classList.remove('cursor-away'); });

  (function loop(){
    x += (mx - x) * .2; y += (my - y) * .2;
    cr.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    requestAnimationFrame(loop);
  })();

  function cursorEnter(t){
    var k = t.getAttribute('data-c') || (t.tagName === 'A' ? 'open' : 'click');
    if (k === 'type' || k === 'pick') {
      cr.classList.add('bar'); cr.classList.remove('hot'); lbl.textContent = ''; return;
    }
    cr.classList.add('hot'); cr.classList.remove('bar'); lbl.textContent = k;
  }
  function cursorLeave(){
    cr.classList.remove('hot','bar'); lbl.textContent = '';
  }
  document.addEventListener('pointerover', function(e){
    var t = e.target.closest(SEL);
    if (!t || (e.relatedTarget && t.contains(e.relatedTarget))) return;
    cursorEnter(t);
  });
  document.addEventListener('pointerout', function(e){
    var t = e.target.closest(SEL);
    if (!t || (e.relatedTarget && t.contains(e.relatedTarget))) return;
    cursorLeave();
  });
}

/* ── nav + reveal ── */
var nav = document.getElementById('nav');
addEventListener('scroll', function(){ nav.classList.toggle('stuck', scrollY > 20); }, {passive:true});

var revealItems = document.querySelectorAll('[data-r]');
if ('IntersectionObserver' in window && !reduced) {
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, {threshold:.1, rootMargin:'0px 0px -50px'});
  revealItems.forEach(function(el,i){
    el.style.transitionDelay = Math.min(i % 4, 3) * 70 + 'ms';
    io.observe(el);
  });
} else {
  revealItems.forEach(function(el){ el.classList.add('in'); });
}

/* ── problem accordions + accessible tabs ── */
document.querySelectorAll('.prob').forEach(function(p, problemIndex){
  var head = p.querySelector('.prob-head');
  var body = p.querySelector('.prob-body');
  var bodyId = 'problem-panel-' + (problemIndex + 1);
  body.id = bodyId;
  head.type = 'button';
  head.setAttribute('aria-controls', bodyId);
  var initiallyOpen = p.classList.contains('open');
  head.setAttribute('aria-expanded', initiallyOpen ? 'true' : 'false');
  body.setAttribute('aria-hidden', initiallyOpen ? 'false' : 'true');
  if (!initiallyOpen) body.setAttribute('inert','');

  head.addEventListener('click', function(){
    var wasOpen = p.classList.contains('open');
    document.querySelectorAll('.prob').forEach(function(o){
      o.classList.remove('open');
      o.querySelector('.prob-head').setAttribute('aria-expanded','false');
      o.querySelector('.prob-body').setAttribute('aria-hidden','true');
      o.querySelector('.prob-body').setAttribute('inert','');
    });
    if (!wasOpen) {
      p.classList.add('open'); head.setAttribute('aria-expanded','true');
      body.setAttribute('aria-hidden','false'); body.removeAttribute('inert');
    }
  });

  var tabList = p.querySelector('.tabs');
  var tabs = [].slice.call(p.querySelectorAll('.tabs button'));
  var panes = [].slice.call(p.querySelectorAll('.pane'));
  tabList.setAttribute('role','tablist');
  tabList.setAttribute('aria-label','Case study details');

  function activateTab(index, moveFocus){
    tabs.forEach(function(tab, i){
      var active = i === index;
      tab.classList.toggle('on', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.tabIndex = active ? 0 : -1;
      panes[i].classList.toggle('on', active);
      panes[i].hidden = !active;
      if (active && moveFocus) tab.focus();
    });
  }

  tabs.forEach(function(t, i){
    var tabId = 'problem-' + (problemIndex + 1) + '-tab-' + (i + 1);
    var paneId = 'problem-' + (problemIndex + 1) + '-pane-' + (i + 1);
    t.type = 'button'; t.id = tabId; t.setAttribute('role','tab'); t.setAttribute('aria-controls',paneId);
    panes[i].id = paneId; panes[i].setAttribute('role','tabpanel'); panes[i].setAttribute('aria-labelledby',tabId);
    t.addEventListener('click', function(e){ e.stopPropagation(); activateTab(i, false); });
    t.addEventListener('keydown', function(e){
      var next = i;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      else return;
      e.preventDefault(); activateTab(next, true);
    });
  });
  activateTab(0, false);
});

/* ── workflow graph ── */
var NODES = [
  { tag:'node 01 — input', title:'Input',
    body:'Where the request lands. Plain text goes in and gets normalised into a consistent shape, so every node downstream can stop guessing what it received.',
    why:'Boring on purpose. Half the weird agent bugs I hit came from a node quietly getting a different shape than it expected.' },
  { tag:'node 02 — system prompt', title:'System Prompt',
    body:'Sets the role and hands the model the tool registry — what exists, what each one takes, when to reach for it.',
    why:'This is where most agent behaviour is actually decided. Change one sentence here and the whole run changes; that surprised me more than it should have.' },
  { tag:'node 03 — tool', title:'Tool',
    body:'Five of them: web search, a sandboxed calculator, a mock email sender that writes a real audit row, a text summariser, and a weather lookup. Adding a sixth is about ten lines in the registry.',
    why:'I made the email sender fake but the audit trail real, so you can watch the side effect without anyone actually getting mail.' },
  { tag:'node 04 — decision router', title:'Decision Router',
    body:'Branches on confidence. Above the threshold it moves on to synthesis; below it, the run loops back for another tool call instead of answering anyway.',
    why:'The node I rewrote most. An agent that admits it needs one more lookup is far more useful than one that guesses fluently.' },
  { tag:'node 05 — output', title:'Output Synthesizer',
    body:'Collects everything the run produced and writes the final answer, streamed back as it is generated so the interface never sits blank.',
    why:'Streaming was less about speed than about trust — you can see it working, which changes how long people are willing to wait.' }
];
var detail = document.getElementById('detail');
var nds = [].slice.call(document.querySelectorAll('.nd'));
var running = false;

function show(i){
  nds.forEach(function(n){ n.classList.remove('on'); });
  nds[i].classList.add('on','seen');
  var d = NODES[i];
  detail.innerHTML = '<span class="tagx">' + d.tag + '</span><h4>' + d.title + '</h4><p>' + d.body +
                     '</p><p class="why">' + d.why + '</p>';
}
nds.forEach(function(n,i){ n.addEventListener('click', function(){ if (!running) show(i); }); });
show(0);

document.getElementById('run').addEventListener('click', function(){
  var btn = this;
  if (running) return;
  running = true; btn.disabled = true; btn.textContent = '● running';
  nds.forEach(function(n){ n.classList.remove('seen'); });
  var i = 0;
  (function step(){
    show(i); i++;
    if (i < NODES.length) setTimeout(step, reduced ? 0 : 1400);
    else { running = false; btn.disabled = false; btn.textContent = '▶ walk through'; }
  })();
});

/* ── the note ── */
function mailto(subject, body){
  location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
}
document.getElementById('fSend').addEventListener('click', function(){
  var n = document.getElementById('fName').value.trim();
  var o = document.getElementById('fOrg').value.trim();
  var w = document.getElementById('fWhy').value;
  var b = document.getElementById('fBack').value.trim();
  var m = document.getElementById('fMsg').value.trim();
  var out = document.getElementById('fSent');
  if (!n || !b) { out.style.color = 'var(--brick)'; out.textContent = 'Need a name and a way to reach you.'; return; }
  out.style.color = 'var(--petrol)';
  out.textContent = 'Opening your mail app — press send there.';
  mailto(n + ' — ' + w,
    'Hi Sharath — I\'m ' + n + (o ? ' from ' + o : '') + '.\n\n' +
    'I\'d like to talk about ' + w + '.\n' +
    'You can reach me at ' + b + '.\n\n' +
    (m || '') + '\n');
});

/* ═══════════ assistant ═══════════ */
var KB = [
  { id:'who', tags:['who','about','yourself','introduce','summary','background','tell me about','profile','overview','bio'],
    a:'Sharath is a software engineer in North Carolina. He works across the stack, but what pulls him in is <b>machine learning and AI systems</b> — and specifically the work of taking something that runs in a notebook and making it survive production.'
      + '<ul><li>Now: full stack engineer at Dreamline AI, a clean-energy platform</li><li>Before: data engineer at Accenture, health operations reporting</li><li>M.S. Computer Science, UMKC</li></ul>' },

  { id:'now', tags:['now','current','currently','present','dreamline','latest','today','doing'],
    a:'He\'s at <b>Dreamline AI</b>, building contractor-facing features on a live clean-energy platform — Next.js and React on the front, Supabase underneath.'
      + '<ul><li>Audited 12 screens against design, fixed 40 issues in one consolidated PR</li><li>Built the Calendly + Supabase scheduling flow, including timezones, rescheduling and cancellation</li><li>Shipped three realtime project views with proper loading, empty and error states</li><li>Handles production debugging, not just feature work</li></ul>' },

  { id:'accenture', tags:['accenture','data engineer','etl','pipeline','redshift','alteryx','dbt','spotfire','before','previous','past'],
    a:'<b>Accenture, 2021–2023</b> — data engineer on health operations reporting.'
      + '<ul><li>10+ Alteryx pipelines moving millions of records a month into Redshift</li><li>Query tuning with CTEs, window functions and sort keys — minutes down to under ten seconds</li><li>20+ dbt models so a source change broke one thing, not the whole report</li><li>Documented lineage so analysts could trace a number without an engineer</li></ul>' },

  { id:'ml', tags:['machine learning','ml','ai','model','llm','agent','agentic','interest','interested','passion','excites','likes','enjoy'],
    a:'This is the part he actually chases. Two angles:'
      + '<ul><li><b>Models that behave</b> — integration, evaluation, failure modes, the guardrails that keep output predictable when inputs are messy</li><li><b>Agentic systems</b> — tool calling, decision routing, confidence thresholds, knowing when to loop back instead of answering</li></ul>'
      + 'He built a whole workflow engine to understand the second one properly. Ask me about the workflow builder.' },

  { id:'builder', tags:['workflow','builder','side project','case study','project','engine','node','graph','tool calling','sse','prisma'],
    a:'<b>Mini AI Workflow Builder</b> — a visual editor where you drag nodes onto a canvas, wire them into a graph, and run it.'
      + '<ul><li>Five node types: input, system prompt, tool, decision router, output synthesizer</li><li>Five built-in tools, including a sandboxed calculator and a mock email sender that writes a real audit row</li><li>Four engine options — and one that needs no API key, so anyone can clone and run it</li><li>Every edit takes a snapshot; you can restore any earlier version</li></ul>'
      + 'There\'s a walkthrough of the graph in the <a href="#builder">side project</a> section.' },

  { id:'problems', tags:['problem','solved','achievement','impact','example','proud','hardest','difficult','challenge','story'],
    a:'Four are written up on this page, with what was wrong and what changed:'
      + '<ul><li>Twelve screens that had drifted from the design — 40 issues, one PR</li><li>A hand-rolled calendar that broke on timezones — replaced with a proper scheduling integration</li><li>A missing query filter showing every contractor everyone else\'s projects</li><li>Reports taking minutes, with analysts rebuilding them by hand every week</li></ul>'
      + 'Open any of them in the <a href="#problems">problems</a> section.' },

  { id:'stack', tags:['stack','skill','tech','technolog','tool','language','framework','know','use','experience with'],
    a:'<ul><li><b>Daily</b> — Python, TypeScript, React, Next.js, SQL, Supabase, Git</li><li><b>Shipped with</b> — FastAPI, Django, Flask, Pytest, PostgreSQL, Redshift, dbt, Alteryx, Pandas, Docker, AWS, Azure, GitHub Actions</li><li><b>ML/AI</b> — scikit-learn, LLM APIs, tool calling, SSE streaming, prompt evaluation</li><li><b>Getting better at</b> — eval harnesses, vector search, model observability</li></ul>' },

  { id:'education', tags:['education','degree','study','studied','university','umkc','jntu','master','bachelor','college','school'],
    a:'<ul><li><b>M.S. Computer Science</b> — University of Missouri–Kansas City</li><li><b>B.Tech Computer Science</b> — JNTU, Hyderabad</li></ul>Certifications: Alteryx Foundation, TIBCO Certified Professional, Oracle Certified Foundation Associate, and Duke\'s Java programming course.' },

  { id:'hire', tags:['why','hire','fit','strength','good at','stand out','different','value','best'],
    a:'Three things the record actually shows, rather than adjectives:'
      + '<ul><li><b>He finishes.</b> The same person writes the feature, tests it, ships it and debugs it at 6pm when it breaks</li><li><b>He finds the work nobody assigned.</b> The 12-screen audit started as an observation and ended as a signed-off deliverable the team kept using</li><li><b>Both halves of the stack.</b> Two years of data engineering under the product work, so schema and query decisions aren\'t guesses</li></ul>' },

  { id:'where', tags:['where','location','based','relocate','remote','city','state','north carolina','visa','authoriz','sponsor','work permit'],
    a:'Based in <b>North Carolina, US</b>. Comfortable fully remote, open to relocating. For work-authorisation specifics, ask him directly — it\'s a better conversation than a line on a website.' },

  { id:'open', tags:['open','available','hiring','looking','role','job','opportunit','notice','start','freelance','contract'],
    a:'Yes — open to <b>full-stack, ML and AI engineering roles</b>, full-time or contract. The quickest route is the note at the bottom of this page, or <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.' },

  { id:'contact', tags:['contact','email','reach','touch','connect','message','talk','hello','hi '],
    a:'Email: <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>. Or fill in the <a href="#contact">note</a> at the bottom — it takes about twenty seconds.' },

  { id:'leetcode', tags:['leetcode','dsa','algorithm','problem solving','practice','competitive'],
    a:'<a href="https://leetcode.com/u/vsharathreddy8/" target="_blank" rel="noopener">leetcode.com/u/vsharathreddy8</a>' },

  { id:'resume', tags:['resume','cv','pdf','download','document'],
    a:'He keeps the PDF current rather than posting it publicly — email <a href="mailto:' + EMAIL + '">' + EMAIL + '</a> and it\'ll come straight back. Most of what\'s in it is on this page anyway, in a form that\'s easier to read.' }
];

var PHONE = ['phone','number','call','mobile','cell','whatsapp','telephone','text him','ring'];
var HELLO = ['hi','hey','hello','yo','sup','hola','good morning','good evening'];
var THANKS = ['thank','thanks','thx','cheers','appreciate','nice','cool','great','awesome'];

var STARTERS = [
  'What is he working on now?',
  'What is he interested in?',
  'Tell me about the workflow builder',
  'What has he actually fixed?',
  'Why should we hire him?',
  'Is he open to roles?'
];

var ask = document.getElementById('ask'), fab = document.getElementById('fab');
var thread = document.getElementById('thread'), chips = document.getElementById('chips');
var input = document.getElementById('askIn'), started = false, lastAskTrigger = null;

function openAsk(e){
  lastAskTrigger = e && e.currentTarget ? e.currentTarget : document.activeElement;
  ask.hidden = false;
  requestAnimationFrame(function(){ ask.classList.add('open'); });
  fab.classList.add('away');
  fab.setAttribute('aria-expanded','true');
  if (!started) {
    started = true;
    reply('I\'m a small assistant Sharath wrote himself — no live model behind it, just his own answers. Ask about his work, what he\'s interested in, or the projects on this page. If I don\'t know something, you can leave him a note right here.', 'hello');
    setChips();
  }
  setTimeout(function(){ input.focus(); }, 300);
}
function closeAsk(){
  ask.classList.remove('open'); fab.classList.remove('away'); fab.setAttribute('aria-expanded','false');
  setTimeout(function(){
    if (!ask.classList.contains('open')) ask.hidden = true;
    if (lastAskTrigger && typeof lastAskTrigger.focus === 'function') lastAskTrigger.focus();
  }, reduced ? 0 : 370);
}
fab.addEventListener('click', openAsk);
document.getElementById('askX').addEventListener('click', closeAsk);
document.querySelectorAll('[data-ask]').forEach(function(b){
  b.setAttribute('aria-haspopup','dialog'); b.setAttribute('aria-controls','ask');
  b.addEventListener('click', openAsk);
});
addEventListener('keydown', function(e){
  if (!ask.classList.contains('open')) return;
  if (e.key === 'Escape') { e.preventDefault(); closeAsk(); return; }
  if (e.key === 'Tab') {
    var focusable = [].slice.call(ask.querySelectorAll('button,input,textarea,select,a[href],[tabindex]:not([tabindex="-1"])')).filter(function(el){ return !el.disabled && !el.hidden; });
    if (!focusable.length) return;
    var first = focusable[0], last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

function bubble(content, cls, allowHtml){
  var d = document.createElement('div');
  d.className = 'b ' + cls;
  if (allowHtml) d.innerHTML = content; else d.textContent = content;
  thread.appendChild(d); thread.scrollTop = thread.scrollHeight;
  return d;
}
function reply(html, from){
  return bubble((from ? '<span class="from">' + from + '</span>' : '') + html, 'them', true);
}
function setChips(list){
  chips.innerHTML = '';
  (list || STARTERS).forEach(function(s){
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = s; b.setAttribute('data-c','ask');
    b.addEventListener('click', function(){ send(s); });
    chips.appendChild(b);
  });
}
function dots(){
  var d = document.createElement('div');
  d.className = 'dots'; d.innerHTML = '<i></i><i></i><i></i>';
  thread.appendChild(d); thread.scrollTop = thread.scrollHeight;
  return d;
}
function has(s, list){ return list.some(function(w){ return s.indexOf(w) > -1; }); }

function match(q){
  var s = ' ' + q.toLowerCase() + ' ', best = null, top = 0;
  KB.forEach(function(e){
    var sc = 0;
    e.tags.forEach(function(t){ if (s.indexOf(t) > -1) sc += t.length > 5 ? 3 : 2; });
    if (sc > top) { top = sc; best = e; }
  });
  return { best: best, score: top };
}

function noteForm(placeholder){
  var w = document.createElement('div');
  w.className = 'mini';
  w.innerHTML = '<input type="text" placeholder="Your name" aria-label="Your name" autocomplete="name" data-c="type">' +
                '<input type="text" placeholder="Email or company" aria-label="Email or company" data-c="type">' +
                '<textarea placeholder="' + placeholder + '" aria-label="Message" data-c="type"></textarea>' +
                '<button type="button" data-c="send">Send it</button>';
  var ins = w.querySelectorAll('input'), ta = w.querySelector('textarea');
  w.querySelector('button').addEventListener('click', function(){
    if (!ins[0].value.trim() || !ins[1].value.trim()) { ta.placeholder = 'Name and contact first, then send.'; return; }
    mailto('Note from ' + ins[0].value.trim(),
      'Hi Sharath,\n\n' + (ta.value.trim() || '(no message)') +
      '\n\n— ' + ins[0].value.trim() + '\n' + ins[1].value.trim() + '\n');
    w.innerHTML = '<span style="font-family:var(--mono); font-size:12px; color:var(--petrol)">Mail app opened — press send there and he\'ll come back to you.</span>';
  });
  return w;
}

function send(q){
  bubble(q, 'you', false);
  input.value = ''; chips.innerHTML = '';
  var d = dots();
  setTimeout(function(){
    d.remove();
    var s = ' ' + q.toLowerCase().trim() + ' ';

    if (has(s, PHONE)) {
      var p = reply('His number isn\'t on the site on purpose — he\'d rather know who he\'s talking to first. Leave your details and he\'ll send it straight back.', 'contact');
      p.appendChild(noteForm('Which role or project is this about?'));
      setChips(['Is he open to roles?','What is his stack?','What has he actually fixed?']);
      return;
    }
    if (q.trim().length < 14 && has(s, HELLO)) {
      reply('Hello. Ask me anything about Sharath — his work, what he\'s into, or the workflow builder he wrote.', 'hello');
      setChips(); return;
    }
    if (q.trim().length < 22 && has(s, THANKS)) {
      reply('Any time. If you want to reach him directly, the note at the bottom of the page is the fastest way.', '');
      setChips(['Is he open to roles?','How do I reach him?']); return;
    }

    var m = match(q);
    if (m.best && m.score >= 2) {
      reply(m.best.a, m.best.id);
      setChips(STARTERS.filter(function(x){ return x.toLowerCase().indexOf(m.best.id) === -1; }).slice(0,4));
    } else {
      var f = reply('I don\'t have an answer for that one — I only know what Sharath has written down. Leave him a note and he\'ll reply himself, usually within a day.', 'no match');
      f.appendChild(noteForm('Ask him anything — this goes straight to his inbox.'));
      setChips(['What is he working on now?','What is he interested in?','How do I reach him?']);
    }
  }, reduced ? 0 : 460 + Math.random() * 340);
}

document.getElementById('askForm').addEventListener('submit', function(e){
  e.preventDefault();
  var v = input.value.trim();
  if (v) send(v);
});

})();
