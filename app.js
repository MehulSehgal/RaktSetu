// RaktSetu — Blood Intelligence Portal
// Main application script
// Interactive Password Toggle
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');
const eyeIcon = document.getElementById('eyeIcon');
if (togglePassword && passwordInput) {
  togglePassword.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    
    if (type === 'text') {
      eyeIcon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>';
      togglePassword.style.color = 'var(--red)';
    } else {
      eyeIcon.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>';
      togglePassword.style.color = 'var(--text-3)';
    }
  });
}


// Impact Dashboard Logic
let impactAnimated = false;
function animateCounter(id, endVal, duration) {
  const el = document.getElementById(id);
  if(!el) return;
  let start = null;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
    el.innerHTML = Math.floor(easeOutQuart * endVal).toLocaleString() + (id==='impactBloodSaved'?' <span class="unit" style="font-size:20px;">units</span>':'');
    if (progress < 1) window.requestAnimationFrame(step);
  };
  window.requestAnimationFrame(step);
}

function drawImpactChart() {
  const svg = document.getElementById('impactChart');
  if(!svg) return;
  const W=920,H=360, padL=50,padR=20,padT=20,padB=40;
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug'];
  const saved = [120, 250, 480, 890, 1400, 2100, 3200, 4521];
  const maxV = 5000;
  const x = i => padL + i*( (W-padL-padR) / (months.length-1) );
  const y = v => H-padB - (v/maxV)*(H-padT-padB);

  function pathFor(arr){ return arr.map((v,i)=> (i===0?'M':'L') + x(i) + ',' + y(v)).join(' '); }
  function areaFor(arr){
    const top = arr.map((v,i)=> x(i)+','+y(v));
    const bot = arr.slice().reverse().map((v,i)=> x(months.length-1-i)+','+y(0));
    return 'M'+top.join(' L ')+' L '+bot.join(' L ')+' Z';
  }

  let s = '';
  // gridlines
  for(let g=0; g<=5; g++){
    const v = g*1000;
    s += `<line x1="${padL}" y1="${y(v)}" x2="${W-padR}" y2="${y(v)}" stroke="#F1F2F4" stroke-width="1"/>`;
    s += `<text x="${padL-10}" y="${y(v)+4}" font-size="11" fill="#9CA3AF" text-anchor="end" font-family="Inter">${v.toLocaleString()}</text>`;
  }
  // x labels
  months.forEach((m,i)=>{
    s += `<text x="${x(i)}" y="${H-15}" font-size="12" fill="#3F4252" text-anchor="middle" font-weight="600" font-family="Inter">${m}</text>`;
  });

  // area and line
  s += `<path d="${areaFor(saved)}" fill="#DC2626" opacity="0.15"/>`;
  s += `<path d="${pathFor(saved)}" fill="none" stroke="#DC2626" stroke-width="3"/>`;

  // dots
  saved.forEach((v,i)=> s += `<circle cx="${x(i)}" cy="${y(v)}" r="7" fill="#DC2626" class="impact-dot" style="cursor:pointer; transition:all 0.2s;" data-val="${v}" data-month="${months[i]}"/>`);

  svg.innerHTML = s;

  // tooltips
  const tooltip = document.getElementById('impactTooltip');
  svg.querySelectorAll('.impact-dot').forEach(dot => {
    dot.addEventListener('mouseenter', (e) => {
      dot.setAttribute('r', '10');
      const val = dot.getAttribute('data-val');
      const month = dot.getAttribute('data-month');
      tooltip.innerHTML = `<div style="font-size:11px; color:#9CA3AF; margin-bottom:2px;">${month} 2026</div><div>Blood Saved: <span style="color:#EF4444;">${parseInt(val).toLocaleString()} units</span></div>`;
      tooltip.style.display = 'block';
      tooltip.style.left = e.clientX + 'px';
      tooltip.style.top = (e.clientY - 15) + 'px';
    });
    dot.addEventListener('mousemove', (e) => {
      tooltip.style.left = e.clientX + 'px';
      tooltip.style.top = (e.clientY - 15) + 'px';
    });
    dot.addEventListener('mouseleave', () => {
      dot.setAttribute('r', '7');
      tooltip.style.display = 'none';
    });
  });
}

// Hook into nav click for Impact
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.nav-btn');
  if (btn && btn.getAttribute('data-page') === 'impact') {
    if (!impactAnimated) {
      setTimeout(() => {
        animateCounter('impactBloodSaved', 4521, 2000);
        animateCounter('impactLivesSaved', 12840, 2500);
        drawImpactChart();
        impactAnimated = true;
      }, 100);
    }
  }
});



<script>
/* ============================================================
   NAVIGATION
============================================================ */
const navBtns = document.querySelectorAll('.nav-btn');
const pages = document.querySelectorAll('.page');
navBtns.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    navBtns.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    pages.forEach(p=>p.classList.remove('active'));
    document.getElementById('page-'+btn.dataset.page).classList.add('active');
  });
});

/* ============================================================
   INVENTORY TABLE
============================================================ */
const invData = [
  {hosp:'AIIMS', bt:'A+', units:22, collected:'12 Jun', expires:'4 days', status:'safe'},
  {hosp:'Safdarjung Hospital', bt:'O-', units:4, collected:'18 Jun', expires:'1 day', status:'critical'},
  {hosp:'Max Healthcare', bt:'B+', units:3, collected:'17 Jun', expires:'<1 day', status:'critical'},
  {hosp:'Fortis', bt:'A-', units:57, collected:'10 Jun', expires:'12 days', status:'safe'},
  {hosp:'RML Hospital', bt:'O+', units:8, collected:'14 Jun', expires:'2 days', status:'low'},
  {hosp:'Apollo', bt:'AB+', units:11, collected:'15 Jun', expires:'3 days', status:'low'},
  {hosp:'Bombay Hospital', bt:'B-', units:19, collected:'13 Jun', expires:'6 days', status:'safe'},
];
function statusLabel(s){ return s==='safe'?'Safe':s==='low'?'Low':'Critical'; }
function actionFor(row){
  if(row.status==='critical' && row.hosp==='Safdarjung Hospital') return `<button class="action-link danger" onclick="document.querySelector('[data-page=sos]').click()">SOS now</button>`;
  if(row.status==='critical') return `<button class="action-link danger" onclick="alert('Redistribution suggestion opened for ${row.hosp}')">Redistribute</button>`;
  if(row.status==='low') return `<button class="action-link" onclick="alert('Transfer request sent for ${row.hosp}')">Request${row.hosp==='RML Hospital'?' transfer':''}</button>`;
  if(row.hosp==='Fortis') return `<span class="action-link muted">—</span>`;
  return `<button class="action-link" onclick="alert('Transfer flow started for ${row.hosp}')">Transfer</button>`;
}
function renderInventory(list){
  document.getElementById('invTableBody').innerHTML = list.map(r=>`
    <tr class="tr-hover">
      <td class="hosp-name">${r.hosp}</td>
      <td class="bt-chip">${r.bt}</td>
      <td>${r.units} units</td>
      <td style="color:var(--text-3);">${r.collected}</td>
      <td style="color:var(--text-3);">${r.expires}</td>
      <td><span class="status-chip ${r.status}">${statusLabel(r.status)}</span></td>
      <td>${actionFor(r)}</td>
    </tr>
  `).join('');
}
renderInventory(invData);
document.getElementById('invSearch').addEventListener('input', e=>{
  const q = e.target.value.toLowerCase();
  renderInventory(invData.filter(r=> r.hosp.toLowerCase().includes(q) || r.bt.toLowerCase().includes(q)));
});

// Add stock functionality
const addStockBtn = document.getElementById('addStockBtn');
if (addStockBtn) {
  addStockBtn.addEventListener('click', () => {
    const bt = prompt('Enter Blood Type to add (e.g., O+, A-, AB+):', 'O+');
    if(!bt) return;
    const units = prompt('Enter number of units:', '5');
    if(!units) return;
    const hosp = prompt('Enter Hospital Name:', 'Local Blood Bank');
    if(!hosp) return;
    
    invData.unshift({
      hosp: hosp,
      bt: bt.toUpperCase(),
      units: parseInt(units) || 1,
      collected: 'Just now',
      expires: '35 days',
      status: 'safe'
    });
    
    renderInventory(invData);
  });
}

/* ============================================================
   DONOR TABLE (Donors page)
============================================================ */
const donorData = [
  {name:'Rahul S.', bt:'O-', last:'112 days ago', elig:'eligible', dist:'2.1 km', rel:'4.9', status:'Confirmed'},
  {name:'Priya M.', bt:'O-', last:'98 days ago', elig:'eligible', dist:'3.4 km', rel:'4.8', status:'En route'},
  {name:'Arjun K.', bt:'A+', last:'31 days ago', elig:'cooldown', dist:'1.2 km', rel:'4.7', status:'Not eligible'},
  {name:'Sana R.', bt:'B+', last:'140 days ago', elig:'eligible', dist:'5.8 km', rel:'4.5', status:'Available'},
  {name:'Vikram T.', bt:'O-', last:'204 days ago', elig:'eligible', dist:'7.0 km', rel:'4.9', status:'Available'},
  {name:'Neha P.', bt:'O+', last:'76 days ago', elig:'eligible', dist:'5.1 km', rel:'4.6', status:'Available'},
  {name:'Imran S.', bt:'A-', last:'45 days ago', elig:'cooldown', dist:'4.5 km', rel:'4.3', status:'Not eligible'},
  {name:'Divya N.', bt:'AB+', last:'180 days ago', elig:'eligible', dist:'8.2 km', rel:'4.8', status:'Available'},
];
function eligBadge(e){
  if(e==='eligible') return '<span class="status-chip safe">Eligible</span>';
  if(e==='cooldown') return '<span class="status-chip low">Cooldown</span>';
  return '<span class="status-chip critical">Not eligible</span>';
}
function renderDonors(list){
  document.getElementById('donorTableBody').innerHTML = list.map(d=>`
    <tr class="tr-hover">
      <td class="hosp-name">${d.name}</td>
      <td class="bt-chip">${d.bt}</td>
      <td style="color:var(--text-3);">${d.last}</td>
      <td>${eligBadge(d.elig)}</td>
      <td style="color:var(--text-3);">${d.dist}</td>
      <td style="color:var(--text-3);">${d.rel}</td>
      <td>${d.status}</td>
    </tr>
  `).join('');
}
renderDonors(donorData);
document.getElementById('donorSearch').addEventListener('input', e=>{
  const q = e.target.value.toLowerCase();
  renderDonors(donorData.filter(d=> d.name.toLowerCase().includes(q) || d.bt.toLowerCase().includes(q)));
});

/* ============================================================
   LIVE HEATMAP — stock bars + tabs + zoom
============================================================ */
const stockData = [
  {bt:'O+', val:18, max:100}, {bt:'O-', val:4, max:100}, {bt:'A+', val:68, max:100},
  {bt:'A-', val:91, max:100}, {bt:'B+', val:52, max:100}, {bt:'B-', val:57, max:100},
  {bt:'AB+', val:84, max:100}, {bt:'AB-', val:11, max:100}
];
document.getElementById('stockBars').innerHTML = stockData.map(s=>`
  <div class="stock-row">
    <div class="stock-row-top"><span class="bt">${s.bt}</span><span class="amt">${s.val}u</span></div>
    <div class="stock-bar-track"><div class="stock-bar-fill" style="width:${s.val}%;"></div></div>
  </div>
`).join('');

document.querySelectorAll('.hm-tabs button').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.hm-tabs button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('hmtab-overview').style.display = btn.dataset.hmtab==='overview' ? 'block':'none';
    document.getElementById('hmtab-actions').style.display = btn.dataset.hmtab==='actions' ? 'block':'none';
  });
});

// Old map zoom removed because we now use Leaflet

/* ============================================================
   AI FORECAST — chart drawing
============================================================ */
function drawForecastChart(){
  const svg = document.getElementById('forecastChart');
  const W=920,H=360, padL=40,padR=20,padT=20,padB=40;
  const days = ['Mon\n23 Jun','Tue\n24 Jun','Wed\n25 Jun','Thu\n26 Jun','Fri\n27 Jun','Sat\n28 Jun','Sun\n29 Jun','Mon\n30 Jun'];
  const predicted = [180,200,213,225,210,190,165,150];
  const stock =     [262,238,215,188,158,110,90,68];
  const maxV = 300;
  const x = i => padL + i*( (W-padL-padR) / (days.length-1) );
  const y = v => H-padB - (v/maxV)*(H-padT-padB);

  function pathFor(arr){ return arr.map((v,i)=> (i===0?'M':'L') + x(i) + ',' + y(v)).join(' '); }
  function areaFor(arr, spread){
    const top = arr.map((v,i)=> x(i)+','+y(Math.min(v+spread,maxV)));
    const bot = arr.slice().reverse().map((v,i)=> x(days.length-1-i)+','+y(Math.max(arr[days.length-1-i]-spread,0)));
    return 'M'+top.join(' L ')+' L '+bot.join(' L ')+' Z';
  }

  let s = '';
  // gridlines
  for(let g=0; g<=6; g++){
    const v = g*50;
    s += `<line x1="${padL}" y1="${y(v)}" x2="${W-padR}" y2="${y(v)}" stroke="#F1F2F4" stroke-width="1"/>`;
    s += `<text x="${padL-10}" y="${y(v)+4}" font-size="11" fill="#9CA3AF" text-anchor="end" font-family="Inter">${v}</text>`;
  }
  // x labels
  days.forEach((d,i)=>{
    const lines = d.split('\n');
    s += `<text x="${x(i)}" y="${H-22}" font-size="11" fill="#3F4252" text-anchor="middle" font-weight="600" font-family="Inter">${lines[0]}</text>`;
    s += `<text x="${x(i)}" y="${H-9}" font-size="10" fill="#9CA3AF" text-anchor="middle" font-family="Inter">${lines[1]}</text>`;
  });
  // critical threshold line (day 4, index 3)
  s += `<line x1="${x(3)}" y1="${padT}" x2="${x(3)}" y2="${H-padB}" stroke="#9CA3AF" stroke-width="1.5" stroke-dasharray="5,4"/>`;

  // shaded confidence areas
  s += `<path d="${areaFor(predicted,18)}" fill="#DC2626" opacity="0.08"/>`;
  s += `<path d="${areaFor(stock,15)}" fill="#16A34A" opacity="0.08"/>`;

  // lines
  s += `<path d="${pathFor(predicted)}" fill="none" stroke="#DC2626" stroke-width="2.5"/>`;
  s += `<path d="${pathFor(stock)}" fill="none" stroke="#16A34A" stroke-width="2.5"/>`;

  // dots
  predicted.forEach((v,i)=> s += `<circle cx="${x(i)}" cy="${y(v)}" r="6" fill="#DC2626" class="chart-dot" style="cursor:pointer; transition:all 0.2s;" data-val="${v}" data-day="${days[i].replace('\\n',' ')}" data-type="Predicted Demand"/>`);
  stock.forEach((v,i)=> s += `<circle cx="${x(i)}" cy="${y(v)}" r="6" fill="#16A34A" class="chart-dot" style="cursor:pointer; transition:all 0.2s;" data-val="${v}" data-day="${days[i].replace('\\n',' ')}" data-type="Available Stock"/>`);

  svg.innerHTML = s;

  // Add hover tooltips
  const tooltip = document.getElementById('chartTooltip');
  if (tooltip) {
    svg.querySelectorAll('.chart-dot').forEach(dot => {
      dot.addEventListener('mouseenter', (e) => {
        dot.setAttribute('r', '9');
        const val = dot.getAttribute('data-val');
        const day = dot.getAttribute('data-day');
        const type = dot.getAttribute('data-type');
        
        tooltip.innerHTML = `<div style="font-size:11px; color:#9CA3AF; margin-bottom:2px;">${day}</div><div>${type}: <span style="color:${type.includes('Predicted') ? '#EF4444' : '#22C55E'};">${val} units</span></div>`;
        tooltip.style.display = 'block';
        tooltip.style.left = e.clientX + 'px';
        tooltip.style.top = (e.clientY - 15) + 'px';
      });
      dot.addEventListener('mousemove', (e) => {
        tooltip.style.left = e.clientX + 'px';
        tooltip.style.top = (e.clientY - 15) + 'px';
      });
      dot.addEventListener('mouseleave', () => {
        dot.setAttribute('r', '6');
        tooltip.style.display = 'none';
      });
    });
  }
}
drawForecastChart();

document.getElementById('initiateTransferBtn').addEventListener('click', function(){
  this.textContent = 'Transfer initiated ✓';
  this.style.background = 'var(--green)';
  setTimeout(()=>{ document.querySelector('[data-page=transfers]').click(); }, 700);
});

let forecastSeconds = 0;
setInterval(()=>{
  forecastSeconds += 30;
  const mins = Math.floor(forecastSeconds/60);
  document.getElementById('forecastUpdated').textContent = mins===0 ? 'Last updated: just now' : `Last updated: ${mins} min ago`;
}, 30000);

/* ============================================================
   SOS NETWORK — donor dots, timer, escalation, response sim
============================================================ */
// generate scattered donor dots around the map (seeded positions)
const dotSeeds = [
  [330,260,'confirmed'],[280,310,'confirmed'],[370,220,'pinged'],[420,300,'pinged'],
  [250,200,'unavailable'],[400,180,'pinged'],[180,280,'pinged'],[330,400,'confirmed'],
  [450,250,'pinged'],[220,350,'unavailable'],[480,200,'pinged'],[150,200,'pinged'],
  [380,420,'unavailable'],[480,400,'pinged'],[200,420,'pinged'],[350,150,'pinged'],
  [420,440,'unavailable'],[150,350,'pinged'],[480,320,'confirmed'],[260,440,'pinged'],
  [510,280,'pinged'],[120,260,'unavailable'],[300,460,'pinged'],[440,160,'pinged'],
];
const dotsHTML = dotSeeds.map(([tx,ty,cls])=> `<div class="donor-dot ${cls}" style="top:${ty}px; left:${tx}px;"></div>`).join('');
document.getElementById('sosDonorDots').innerHTML = dotsHTML;

document.querySelectorAll('.sos-tabs button').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.sos-tabs button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// SOS active duration timer
let sosStartMs = Date.now() - (2*60+14)*60*1000; // started 2h14m ago
function updateSosTimer(){
  const diffMin = Math.floor((Date.now()-sosStartMs)/60000);
  const h = Math.floor(diffMin/60), m = diffMin%60;
  document.getElementById('sosTimer').textContent = `${h}h ${m}m`;
}
updateSosTimer();
setInterval(updateSosTimer, 30000);

function updateLastUpdated(){
  document.getElementById('lastUpdated').textContent = 'Last updated: ' + new Date().toLocaleTimeString('en-IN',{hour12:true});
}
updateLastUpdated();
setInterval(updateLastUpdated, 15000);

// escalation
let pinged = 847, confirmed = 12, enroute = 3;
let radiusLevel = 1; // 0=3km,1=7km,2=15km
function updateDonut(){
  const pct = (confirmed/pinged*100);
  document.getElementById('donutPct').textContent = pct.toFixed(1)+'%';
  document.getElementById('donutFrac').textContent = `(${confirmed} of ${pinged})`;
  document.getElementById('acceptRate').textContent = (confirmed/pinged*100).toFixed(1)+'%';
  const circumference = 238.76;
  const offset = circumference - (pct/100)*circumference;
  document.getElementById('donutCircle').style.strokeDashoffset = Math.max(offset, 20);
}
document.getElementById('escalateBtn').addEventListener('click', function(){
  if(radiusLevel>=2){ return; }
  radiusLevel++;
  pinged += 312;
  document.getElementById('mfbPinged').textContent = pinged;
  document.getElementById('barNum15').textContent = parseInt(document.getElementById('barNum15').textContent)+ (radiusLevel===2?78:0);

  if(radiusLevel===2){
    this.querySelector('.sub') ? null : null;
    this.innerHTML = 'Maximum radius reached <span class="sub">Nearest blood bank stock alerted as backup</span>';
    this.disabled = true;
  } else {
    this.innerHTML = `Escalate radius to 15 km <span class="sub" id="escalateSub">Will include 248 more donors</span>`;
  }

  // add timeline entry
  const tl = document.getElementById('timelineList');
  const div = document.createElement('div');
  div.className = 'timeline-item';
  const now = new Date().toLocaleTimeString('en-IN',{hour12:true,hour:'2-digit',minute:'2-digit'});
  div.innerHTML = `<div class="timeline-dot-wrap"><div class="timeline-dot amber"></div></div>
    <div class="timeline-body"><div class="timeline-time">${now}</div><div class="timeline-text">Radius escalated — ${312} more donors pinged</div></div>`;
  // remove "line" from previous last item, add line to it
  const items = tl.querySelectorAll('.timeline-item');
  const lastWrap = items[items.length-1].querySelector('.timeline-dot-wrap');
  if(!lastWrap.querySelector('.timeline-line')){
    const line = document.createElement('div'); line.className='timeline-line'; lastWrap.appendChild(line);
  }
  tl.appendChild(div);

  updateDonut();
});

// periodic donor confirmation simulation
const namePool = [
  {n:'Sana K.', i:'SK'},{n:'Vikram T.', i:'VT'},{n:'Anjali R.', i:'AR'},
  {n:'Imran S.', i:'IS'},{n:'Divya N.', i:'DN'},{n:'Karan M.', i:'KM'}
];
function simulateConfirmation(){
  if(confirmed >= pinged*0.06) return; // cap a bit
  confirmed++;
  enroute = Math.min(enroute+1, 8);
  document.getElementById('mfbConfirmed').textContent = confirmed;
  document.getElementById('mfbEnroute').textContent = enroute;
  updateDonut();

  const pick = namePool[Math.floor(Math.random()*namePool.length)];
  const dist = (2+Math.random()*7).toFixed(1);
  const eta = 8+Math.floor(Math.random()*20);
  const list = document.getElementById('sosDonorList');
  const card = document.createElement('div');
  card.className = 'donor-card flash';
  card.innerHTML = `
    <div class="d-avatar">${pick.i}</div>
    <div class="d-info"><div class="d-name">${pick.n}</div><div class="d-sub">O- · ${dist} km</div></div>
    <div class="d-status-col"><span class="status-pill confirmed">Confirmed</span><div class="d-eta">ETA ${eta} min</div></div>
  `;
  list.prepend(card);
  if(list.children.length > 6) list.removeChild(list.lastChild);

  // timeline
  const tl = document.getElementById('timelineList');
  const now = new Date().toLocaleTimeString('en-IN',{hour12:true,hour:'2-digit',minute:'2-digit'});
  const div = document.createElement('div');
  div.className = 'timeline-item';
  div.innerHTML = `<div class="timeline-dot-wrap"><div class="timeline-dot green"></div></div>
    <div class="timeline-body"><div class="timeline-time">${now}</div><div class="timeline-text">${pick.n} confirmed — ETA ${eta} min</div></div>`;
  const items = tl.querySelectorAll('.timeline-item');
  const lastWrap = items[items.length-1].querySelector('.timeline-dot-wrap');
  if(!lastWrap.querySelector('.timeline-line')){
    const line = document.createElement('div'); line.className='timeline-line'; lastWrap.appendChild(line);
  }
  tl.appendChild(div);
  tl.parentElement.scrollTop = tl.parentElement.scrollHeight;

  // flip a random unavailable/pinged dot to confirmed on map
  const dots = document.querySelectorAll('#sosDonorDots .donor-dot.pinged');
  if(dots.length){
    const d = dots[Math.floor(Math.random()*dots.length)];
    d.classList.remove('pinged'); d.classList.add('confirmed');
  }
}
setInterval(()=>{ if(Math.random()<0.5) simulateConfirmation(); }, 7000);
updateDonut();

/* ============================================================
   TRANSFER ETA countdown (heatmap + transfers page)
============================================================ */
let transferEtaMin = 35;
setInterval(()=>{
  if(transferEtaMin>0){
    transferEtaMin--;
    document.getElementById('transferEta').textContent = 'ETA '+transferEtaMin+' min';
    document.getElementById('transferEta2').textContent = transferEtaMin+' min';
  }
}, 20000);

/* ============================================================
   NEW: LOGIN & USER DASHBOARD LOGIC
============================================================ */
const roleButtons = document.querySelectorAll('.role-btn');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const identifierInput = document.getElementById('identifier');
let currentRole = 'user'; // Default role

// Handle navigation between Login and Register
document.getElementById('linkToRegister').addEventListener('click', (e) => {
  e.preventDefault();
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-register').classList.add('active');
});

document.getElementById('linkToLogin').addEventListener('click', (e) => {
  e.preventDefault();
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-login').classList.add('active');
});

// Handle registration submission
registerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const regBtn = document.getElementById('btn-register');
  const originalText = regBtn.textContent;
  regBtn.textContent = 'Registering...';
  regBtn.disabled = true;
  regBtn.style.opacity = '0.7';

  setTimeout(() => {
    // Save to local storage mock
    const mobile = document.getElementById('regMobile').value.trim();
    const name = document.getElementById('regName').value.trim();
    localStorage.setItem('raktsetu_registered_donor_' + mobile, JSON.stringify({
      name: name,
      mobile: mobile,
      bloodGroup: document.getElementById('regBloodGroup').value,
      location: document.getElementById('regLocation').value
    }));

    regBtn.style.backgroundColor = '#16A34A';
    regBtn.textContent = 'Account Created! Redirecting...';
    
    setTimeout(() => {
      // Reset form & Go back to login
      regBtn.style.backgroundColor = 'var(--red)';
      regBtn.textContent = originalText;
      regBtn.disabled = false;
      regBtn.style.opacity = '1';
      registerForm.reset();

      document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
      document.getElementById('page-login').classList.add('active');
      
      // Auto-fill identifier to make it easy
      document.getElementById('identifier').value = mobile;
      alert("Registration successful! You can now log in.");
    }, 1000);
  }, 1200);
});

// Handle role switching
roleButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    roleButtons.forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    currentRole = e.target.dataset.role;
    
    if(currentRole === 'user') {
      identifierInput.placeholder = "Enter your registered mobile or email";
      document.getElementById('createAccountWrap').style.display = 'block';
    } else if (currentRole === 'hospital') {
      identifierInput.placeholder = "Enter Hospital ID or Email";
      document.getElementById('createAccountWrap').style.display = 'none';
    } else if (currentRole === 'admin') {
      identifierInput.placeholder = "Enter Admin Username or Email";
      document.getElementById('createAccountWrap').style.display = 'none';
    }
  });
});

// Handle login submission
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const identifier = identifierInput.value.trim();
  const password = document.getElementById('password').value;

  if (!identifier || !password) {
    alert('Please fill in all fields.');
    return;
  }

  const submitBtn = document.getElementById('btn-submit');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Authenticating...';
  submitBtn.disabled = true;
  submitBtn.style.opacity = '0.7';

  setTimeout(() => {
    if (currentRole === 'user') {
      // Check registration for donor
      const donorDataStr = localStorage.getItem('raktsetu_registered_donor_' + identifier);
      if (!donorDataStr) {
         submitBtn.style.backgroundColor = 'var(--red)';
         submitBtn.textContent = originalText;
         submitBtn.disabled = false;
         submitBtn.style.opacity = '1';
         alert("Account not found. Please create an account first.");
         return;
      }
    }

    // Save session
    localStorage.setItem('raktsetu_session', JSON.stringify({ role: currentRole, identifier: identifier }));
    submitBtn.style.backgroundColor = '#16A34A';
    submitBtn.textContent = 'Success! Redirecting...';
    
    setTimeout(() => {
      // Hide login page
      document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
      
      if (currentRole === 'user') {
        document.getElementById('page-user-dashboard').classList.add('active');
        const donorDataStr = localStorage.getItem('raktsetu_registered_donor_' + identifier);
        let name = identifier ? identifier.split('@')[0] : 'Donor';
        let bg = 'O-';
        if (donorDataStr) {
          const donorData = JSON.parse(donorDataStr);
          name = donorData.name;
          bg = donorData.bloodGroup;
        }
        document.getElementById('greetingName').textContent = `Hello, ${name}!`;
        // Update blood group UI safely if it exists
        const bgLabel = document.querySelector('.bt-label');
        if (bgLabel) {
           bgLabel.textContent = bg;
        }
        // Trigger SOS demo
        setTimeout(() => {
          if (document.getElementById('availabilityToggle').checked) {
            document.getElementById('sosOverlay').classList.add('active');
          }
        }, 3000);
      } else if (currentRole === 'admin') {
        // Show Admin Dashboard
        document.getElementById('mainTopNav').style.display = 'flex';
        const rolePill = document.querySelector('.role-pill');
        rolePill.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> System Admin';
        document.getElementById('page-admin-dashboard').classList.add('active');
      } else {
        // Show Hospital Dashboard
        document.getElementById('mainTopNav').style.display = 'flex';
        const rolePill = document.querySelector('.role-pill');
        rolePill.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> Hospital Admin';
        document.getElementById('page-heatmap').classList.add('active');
        initMap();
        setTimeout(() => leafletMap.invalidateSize(), 100);
      }
      
      // Reset form
      submitBtn.style.backgroundColor = 'var(--red)';
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
      submitBtn.style.opacity = '1';
      loginForm.reset();
    }, 1000);
  }, 1200);
});

// Handle Logout
document.getElementById('logoutBtnDonor').addEventListener('click', () => {
  localStorage.removeItem('raktsetu_session');
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-login').classList.add('active');
});

document.getElementById('logoutBtnHospital').addEventListener('click', () => {
  localStorage.removeItem('raktsetu_session');
  document.getElementById('mainTopNav').style.display = 'none';
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-login').classList.add('active');
});

// Handle Availability Toggle
const toggle = document.getElementById('availabilityToggle');
const statusText = document.getElementById('statusText');
toggle.addEventListener('change', (e) => {
  if (e.target.checked) {
    statusText.textContent = "Available";
    statusText.style.color = "var(--green)";
  } else {
    statusText.textContent = "Not Now";
    statusText.style.color = "#6C6364";
  }
});

// Handle SOS Modal in User Dashboard
const confirmSosBtn = document.getElementById('confirmSosBtn');
const declineSosBtn = document.getElementById('declineSosBtn');
const sosOverlay = document.getElementById('sosOverlay');
confirmSosBtn.addEventListener('click', () => {
  confirmSosBtn.textContent = 'Location Shared! Thank you.';
  confirmSosBtn.style.backgroundColor = 'var(--green)';
  declineSosBtn.style.display = 'none';
  setTimeout(() => {
    sosOverlay.classList.remove('active');
    setTimeout(() => {
      confirmSosBtn.textContent = 'I am Available. Share ETA.';
      confirmSosBtn.style.backgroundColor = 'var(--red)';
      declineSosBtn.style.display = 'block';
    }, 500);
  }, 2000);
});
declineSosBtn.addEventListener('click', () => {
  sosOverlay.classList.remove('active');
});

// Add mock handlers for unused buttons to prevent broken clicks
document.querySelectorAll('.forgot-password, .btn-outline').forEach(btn => {
  // Avoid attaching to buttons we specifically handle elsewhere
  if (btn.id === 'btnCancelMedical' || btn.textContent.includes('Update Medical History') || btn.textContent.includes('Export Report')) return;
  if (btn.textContent.includes('Forgot Password')) {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      alert('This feature is coming soon in the final version!');
    });
  }
});

// Handle Medical History Modal
const medicalModal = document.getElementById('medicalModal');
const btnUpdateMedical = document.getElementById('btnUpdateMedical');
if (btnUpdateMedical) {
  btnUpdateMedical.addEventListener('click', () => {
    medicalModal.classList.add('active');
  });
}
document.getElementById('btnCancelMedical').addEventListener('click', () => {
  medicalModal.classList.remove('active');
});
document.getElementById('btnSaveMedical').addEventListener('click', () => {
  const btn = document.getElementById('btnSaveMedical');
  btn.textContent = 'Updating...';
  setTimeout(() => {
    btn.textContent = 'Success!';
    btn.style.backgroundColor = 'var(--green)';
    setTimeout(() => {
      medicalModal.classList.remove('active');
      btn.textContent = 'Confirm & Update Status';
      btn.style.backgroundColor = 'var(--red)';
    }, 1000);
  }, 800);
});

// Handle Notification Button
const notificationBtn = document.getElementById('notificationBtn');
if (notificationBtn) {
  notificationBtn.addEventListener('click', () => {
    alert('You have 3 new notifications!\n\n- Urgent O- request at Safdarjung Hospital\n- Low stock alert at AIIMS\n- New verified donor registered in your area');
  });
}

// Leaflet Map Initialization & Filtering
let leafletMap;
let markerLayerGroup;

// Hospital Data for Delhi
const hospitalsData = [
  { name: "AIIMS", lat: 28.5665, lng: 77.2100, bt: "A+", urgency: "safe", dist: "Connaught Place / Karol Bagh", meta: "22 units · 4d" },
  { name: "Safdarjung Hospital", lat: 28.5684, lng: 77.2065, bt: "O-", urgency: "critical", dist: "South Delhi", meta: "4 units · 1d" },
  { name: "NGO Drive Liveaben", lat: 28.5244, lng: 77.1855, bt: "O+", urgency: "safe", dist: "South Delhi", meta: "84 units · 9d" },
  { name: "Max Healthcare", lat: 28.6288, lng: 77.2064, bt: "B+", urgency: "critical", dist: "Connaught Place / Karol Bagh", meta: "3 units · <1d" },
  { name: "Fortis", lat: 28.5355, lng: 77.2654, bt: "A-", urgency: "safe", dist: "South Delhi", meta: "57 units · 12d" },
  { name: "RML Hospital", lat: 28.6255, lng: 77.1998, bt: "O+", urgency: "low", dist: "South Delhi", meta: "8 units · 2d" },
  { name: "Apollo", lat: 28.5283, lng: 77.2776, bt: "AB+", urgency: "low", dist: "Connaught Place / Karol Bagh", meta: "11 units" },
  { name: "Sir Ganga Ram Hospital", lat: 28.6385, lng: 77.1903, bt: "B-", urgency: "critical", dist: "Connaught Place / Karol Bagh", meta: "1 unit · <1d" },
  { name: "Holy Family Hospital", lat: 28.5623, lng: 77.2764, bt: "O+", urgency: "low", dist: "South Delhi", meta: "14 units · 4d" },
  { name: "Medanta Mediclinic", lat: 28.5559, lng: 77.2343, bt: "AB-", urgency: "critical", dist: "South Delhi", meta: "0 units · ASAP" },
  { name: "Lok Nayak Hospital", lat: 28.6384, lng: 77.2407, bt: "A+", urgency: "safe", dist: "Connaught Place / Karol Bagh", meta: "45 units · 10d" },
  { name: "Venkateshwar Hospital", lat: 28.5888, lng: 77.0372, bt: "O-", urgency: "low", dist: "Gurugram", meta: "8 units · 3d" },
  { name: "Artemis Hospital", lat: 28.4312, lng: 77.0689, bt: "B+", urgency: "safe", dist: "Gurugram", meta: "30 units · 7d" },
  { name: "Paras Hospital", lat: 28.4447, lng: 77.0940, bt: "AB+", urgency: "critical", dist: "Gurugram", meta: "2 units · <1d" },
  { name: "Donor: Rahul S.", lat: 28.5721, lng: 77.2289, bt: "O-", urgency: "safe", dist: "South Delhi", meta: "Available Now" },
  { name: "Donor: Priya K.", lat: 28.6322, lng: 77.2185, bt: "A+", urgency: "safe", dist: "Connaught Place / Karol Bagh", meta: "Available Now" },
  { name: "Donor: Amit V.", lat: 28.4595, lng: 77.0266, bt: "B-", urgency: "safe", dist: "Gurugram", meta: "Available in 2 hrs" }
];

function initMap() {
  if (leafletMap) return; // Already initialized
  leafletMap = L.map('hmMap').setView([28.58, 77.22], 12);
  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
  }).addTo(leafletMap);
  
  markerLayerGroup = L.layerGroup().addTo(leafletMap);
  renderMarkers();
}

function renderMarkers() {
  if (!markerLayerGroup) return;
  markerLayerGroup.clearLayers();
  
  const selectedBtNode = document.querySelector('input[name="bt"]:checked');
  const selectedBt = selectedBtNode ? selectedBtNode.parentNode.textContent.trim() : 'All types';
  
  const selectedUrgNode = document.querySelector('input[name="urg"]:checked');
  const selectedUrgText = selectedUrgNode ? selectedUrgNode.parentNode.textContent.trim() : '';
  let selectedUrg = 'all';
  if (selectedUrgText.includes('Critical')) selectedUrg = 'critical';
  if (selectedUrgText.includes('Low')) selectedUrg = 'low';
  if (selectedUrgText.includes('Safe')) selectedUrg = 'safe';

  const checkedDists = Array.from(document.querySelectorAll('.hm-filters .check-row input:checked')).map(cb => cb.parentNode.textContent.trim());

  let hospDataToRender = hospitalsData.filter(pin => {
    let show = true;
    if (selectedBt !== 'All types' && pin.bt !== selectedBt) show = false;
    if (selectedUrg !== 'all' && pin.urgency !== selectedUrg) show = false;
    if (checkedDists.length > 0 && !checkedDists.includes(pin.dist)) show = false;
    if (checkedDists.length === 0) show = false;
    return show;
  });

  hospDataToRender.forEach(pin => {
    // Custom Icon based on urgency
    let color = '#10B981'; // safe
    if (pin.urgency === 'critical') color = '#EF4444';
    if (pin.urgency === 'low') color = '#F59E0B';
    
    const customIcon = L.divIcon({
      className: 'custom-leaflet-icon',
      html: `<div style="background-color: ${color}; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 3px 6px rgba(0,0,0,0.3);"></div>`,
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });
    
    const marker = L.marker([pin.lat, pin.lng], { icon: customIcon }).addTo(markerLayerGroup);
    marker.bindPopup(`<div style="font-family:'Nunito',sans-serif;"><b style="font-size:16px;">${pin.name}</b><br/><span style="color:#6C6364;">${pin.meta}</span><br/><strong style="color:var(--red);">${pin.bt}</strong> - ${pin.urgency}</div>`);
  });
}

document.querySelectorAll('.hm-filters input, .hm-filters select').forEach(filter => {
  filter.addEventListener('change', () => {
    renderMarkers();
  });
});

// Initialize the map when clicking navigation tabs that lead to heatmap
document.querySelectorAll('.nav-btn, .role-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    setTimeout(() => {
      if (document.getElementById('page-heatmap').classList.contains('active')) {
        initMap();
        setTimeout(() => leafletMap.invalidateSize(), 100);
      }
    }, 100); // Give time for transitions
  });
});

// Handle profile dropdown
const profileBtn = document.getElementById('profileBtn');
const profileDropdown = document.getElementById('profileDropdown');
const profileBtnDonor = document.getElementById('profileBtnDonor');
const profileDropdownDonor = document.getElementById('profileDropdownDonor');

[ {btn: profileBtn, drop: profileDropdown}, {btn: profileBtnDonor, drop: profileDropdownDonor} ].forEach(p => {
  if (p.btn && p.drop) {
    p.btn.addEventListener('click', (e) => {
      e.stopPropagation();
      p.drop.style.display = p.drop.style.display === 'none' ? 'flex' : 'none';
    });
  }
});
document.addEventListener('click', (e) => {
  if (profileBtn && !profileBtn.contains(e.target)) profileDropdown.style.display = 'none';
  if (profileBtnDonor && !profileBtnDonor.contains(e.target)) profileDropdownDonor.style.display = 'none';
});

// My Profile Modal logic
document.querySelectorAll('.btn-my-profile').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation(); // stop from bubbling to profileBtn
    const sessionStr = localStorage.getItem('raktsetu_session');
    if (!sessionStr) return;
    const session = JSON.parse(sessionStr);
    const content = document.getElementById('profileModalContent');
    
    let html = '';
    if (session.role === 'user') {
      const donorStr = localStorage.getItem('raktsetu_registered_donor_' + session.identifier);
      if (donorStr) {
        const donor = JSON.parse(donorStr);
        html = `
          <div style="display:flex; align-items:center; gap:16px; margin-bottom:20px;">
            <div style="width:60px; height:60px; border-radius:50%; background:var(--red); color:white; display:flex; align-items:center; justify-content:center; font-size:24px; font-weight:bold;">${donor.name.charAt(0)}</div>
            <div>
              <div style="font-size:18px; font-weight:700; color:var(--text-1);">${donor.name}</div>
              <div style="color:var(--text-3); font-size:14px;">Registered Donor</div>
            </div>
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
            <div style="background:var(--bg); padding:12px; border-radius:8px;">
              <div style="font-size:12px; color:var(--text-3);">Blood Type</div>
              <div style="font-weight:700; color:var(--red); font-size:16px;">${donor.bloodGroup}</div>
            </div>
            <div style="background:var(--bg); padding:12px; border-radius:8px;">
              <div style="font-size:12px; color:var(--text-3);">Mobile / Email</div>
              <div style="font-weight:600; color:var(--text-1); font-size:14px; word-break:break-all;">${session.identifier}</div>
            </div>
            <div style="background:var(--bg); padding:12px; border-radius:8px; grid-column:span 2;">
              <div style="font-size:12px; color:var(--text-3);">Medical Conditions</div>
              <div style="font-weight:600; color:var(--text-1); font-size:14px;">${donor.conditions || 'None reported'}</div>
            </div>
          </div>
        `;
      }
    } else if (session.role === 'hospital') {
      html = `
        <div style="display:flex; align-items:center; gap:16px; margin-bottom:20px;">
          <div style="width:60px; height:60px; border-radius:50%; background:var(--blue); color:white; display:flex; align-items:center; justify-content:center; font-size:24px; font-weight:bold;">H</div>
          <div>
            <div style="font-size:18px; font-weight:700; color:var(--text-1);">${session.identifier}</div>
            <div style="color:var(--text-3); font-size:14px;">Hospital Administrator</div>
          </div>
        </div>
        <div style="background:var(--bg); padding:16px; border-radius:8px;">
          <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
            <span style="color:var(--text-3);">Network Status</span>
            <span style="color:var(--green); font-weight:600;">Active & Verified</span>
          </div>
          <div style="display:flex; justify-content:space-between;">
            <span style="color:var(--text-3);">Assigned District</span>
            <span style="color:var(--text-1); font-weight:600;">Delhi Region</span>
          </div>
        </div>
      `;
    } else {
      html = `
        <div style="display:flex; align-items:center; gap:16px; margin-bottom:20px;">
          <div style="width:60px; height:60px; border-radius:50%; background:var(--text-1); color:white; display:flex; align-items:center; justify-content:center; font-size:24px; font-weight:bold;"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></div>
          <div>
            <div style="font-size:18px; font-weight:700; color:var(--text-1);">${session.identifier}</div>
            <div style="color:var(--text-3); font-size:14px;">System Administrator</div>
          </div>
        </div>
        <div style="background:var(--bg); padding:16px; border-radius:8px;">
          <p style="margin:0 0 10px; color:var(--text-2); font-size:14px;">You have full root access to the RaktSetu platform.</p>
          <ul style="margin:0; padding-left:20px; color:var(--text-1); font-size:13px; font-weight:600;">
            <li>Manage all hospital nodes</li>
            <li>Override inventory critical alerts</li>
            <li>Access global system analytics</li>
          </ul>
        </div>
      `;
    }
    
    content.innerHTML = html;
    document.getElementById('profileModal').style.display = 'flex';
    if (profileDropdown) profileDropdown.style.display = 'none';
    if (profileDropdownDonor) profileDropdownDonor.style.display = 'none';
  });
});

// Interactive Password Toggle
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');
const eyeIcon = document.getElementById('eyeIcon');
if (togglePassword && passwordInput) {
  togglePassword.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    
    if (type === 'text') {
      eyeIcon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>';
      togglePassword.style.color = 'var(--red)';
    } else {
      eyeIcon.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>';
      togglePassword.style.color = 'var(--text-3)';
    }
  });
}


// Impact Dashboard Logic
let impactAnimated = false;
function animateCounter(id, endVal, duration) {
  const el = document.getElementById(id);
  if(!el) return;
  let start = null;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
    el.innerHTML = Math.floor(easeOutQuart * endVal).toLocaleString() + (id==='impactBloodSaved'?' <span class="unit" style="font-size:20px;">units</span>':'');
    if (progress < 1) window.requestAnimationFrame(step);
  };
  window.requestAnimationFrame(step);
}

function drawImpactChart() {
  const svg = document.getElementById('impactChart');
  if(!svg) return;
  const W=920,H=360, padL=50,padR=20,padT=20,padB=40;
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug'];
  const saved = [120, 250, 480, 890, 1400, 2100, 3200, 4521];
  const maxV = 5000;
  const x = i => padL + i*( (W-padL-padR) / (months.length-1) );
  const y = v => H-padB - (v/maxV)*(H-padT-padB);

  function pathFor(arr){ return arr.map((v,i)=> (i===0?'M':'L') + x(i) + ',' + y(v)).join(' '); }
  function areaFor(arr){
    const top = arr.map((v,i)=> x(i)+','+y(v));
    const bot = arr.slice().reverse().map((v,i)=> x(months.length-1-i)+','+y(0));
    return 'M'+top.join(' L ')+' L '+bot.join(' L ')+' Z';
  }

  let s = '';
  // gridlines
  for(let g=0; g<=5; g++){
    const v = g*1000;
    s += `<line x1="${padL}" y1="${y(v)}" x2="${W-padR}" y2="${y(v)}" stroke="#F1F2F4" stroke-width="1"/>`;
    s += `<text x="${padL-10}" y="${y(v)+4}" font-size="11" fill="#9CA3AF" text-anchor="end" font-family="Inter">${v.toLocaleString()}</text>`;
  }
  // x labels
  months.forEach((m,i)=>{
    s += `<text x="${x(i)}" y="${H-15}" font-size="12" fill="#3F4252" text-anchor="middle" font-weight="600" font-family="Inter">${m}</text>`;
  });

  // area and line
  s += `<path d="${areaFor(saved)}" fill="#DC2626" opacity="0.15"/>`;
  s += `<path d="${pathFor(saved)}" fill="none" stroke="#DC2626" stroke-width="3"/>`;

  // dots
  saved.forEach((v,i)=> s += `<circle cx="${x(i)}" cy="${y(v)}" r="7" fill="#DC2626" class="impact-dot" style="cursor:pointer; transition:all 0.2s;" data-val="${v}" data-month="${months[i]}"/>`);

  svg.innerHTML = s;

  // tooltips
  const tooltip = document.getElementById('impactTooltip');
  svg.querySelectorAll('.impact-dot').forEach(dot => {
    dot.addEventListener('mouseenter', (e) => {
      dot.setAttribute('r', '10');
      const val = dot.getAttribute('data-val');
      const month = dot.getAttribute('data-month');
      tooltip.innerHTML = `<div style="font-size:11px; color:#9CA3AF; margin-bottom:2px;">${month} 2026</div><div>Blood Saved: <span style="color:#EF4444;">${parseInt(val).toLocaleString()} units</span></div>`;
      tooltip.style.display = 'block';
      tooltip.style.left = e.clientX + 'px';
      tooltip.style.top = (e.clientY - 15) + 'px';
    });
    dot.addEventListener('mousemove', (e) => {
      tooltip.style.left = e.clientX + 'px';
      tooltip.style.top = (e.clientY - 15) + 'px';
    });
    dot.addEventListener('mouseleave', () => {
      dot.setAttribute('r', '7');
      tooltip.style.display = 'none';
    });
  });
}

// Hook into nav click for Impact
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.nav-btn');
  if (btn && btn.getAttribute('data-page') === 'impact') {
    if (!impactAnimated) {
      setTimeout(() => {
        animateCounter('impactBloodSaved', 4521, 2000);
        animateCounter('impactLivesSaved', 12840, 2500);
        drawImpactChart();
        impactAnimated = true;
      }, 100);
    }
  }
});

