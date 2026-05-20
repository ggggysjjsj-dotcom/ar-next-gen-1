// ===== AR NEXT GEN — Main Application (Part 1: Core + Home + Policies) =====
let currentPage = 'home';
let currentExtra = null;
let data = getData();

// ===== PARTICLES (Grid Dots) =====
function initDotsBackground(){
  const canvas = document.getElementById("bg-dots");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let w = 0, h = 0, dpr = 1;
  const points = [];
  const gap = 22;

  let mouse = { x: -9999, y: -9999, active: false };

  function resize() {
    dpr = Math.max(1, window.devicePixelRatio || 1);
    w = window.innerWidth;
    h = window.innerHeight;

    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    points.length = 0;
    for (let y = gap / 2; y < h; y += gap) {
      for (let x = gap / 2; x < w; x += gap) {
        points.push({
          ox: x,
          oy: y,
          x,
          y,
          vx: 0,
          vy: 0,
          r: 1.1 + Math.random() * 0.7
        });
      }
    }
  }

  window.addEventListener("resize", resize);

  window.addEventListener("pointermove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  });

  window.addEventListener("pointerleave", () => {
    mouse.active = false;
    mouse.x = -9999;
    mouse.y = -9999;
  });

  function draw() {
    ctx.clearRect(0, 0, w, h);

    for (const p of points) {
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.hypot(dx, dy);
      const radius = 120;

      if (mouse.active && dist < radius) {
        const force = (1 - dist / radius) * 1.8;
        const angle = Math.atan2(dy, dx);
        p.vx += Math.cos(angle) * force * 0.45;
        p.vy += Math.sin(angle) * force * 0.45;
      }

      p.vx += (p.ox - p.x) * 0.02;
      p.vy += (p.oy - p.y) * 0.02;

      p.vx *= 0.9;
      p.vy *= 0.9;

      p.x += p.vx;
      p.y += p.vy;

      const motion = Math.min(1, Math.hypot(p.vx, p.vy) / 8);
      const alpha = 0.14 + motion * 0.4;

      ctx.beginPath();
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.arc(p.x, p.y, p.r + motion * 1.1, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }

  resize();
  draw();
}

// ===== NAVBAR =====
function initNavbar(){
  const navbar=document.getElementById('navbar');
  window.addEventListener('scroll',()=>{
    navbar.classList.toggle('scrolled',window.scrollY>50);
  });
  const hamburger=document.getElementById('nav-hamburger');
  const mobileMenu=document.getElementById('mobile-menu');
  
  // Render dynamic socials in navbar
  const navSocials = document.getElementById('nav-socials');
  if(navSocials && data.settings?.councilSocials) {
    navSocials.innerHTML = data.settings.councilSocials.map(s => {
      const p = getPlatformInfo(s.platform);
      return `<a href="${s.url}" target="_blank" title="${p.name}" class="nav-search-btn">${p.icon}</a>`;
    }).join('');
  }
  
  hamburger.addEventListener('click',()=>{
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  document.querySelectorAll('[data-page]').forEach(el=>{
    el.addEventListener('click',e=>{
      e.preventDefault();
      const page=el.getAttribute('data-page');
      if(page==='member-detail') return;
      navigateTo(page);
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
}


// ===== ROUTING =====
function navigateTo(page, extra){
  currentPage=page;
  currentExtra=extra;
  window.scrollTo({top:0,behavior:'smooth'});
  document.querySelectorAll('.nav-link').forEach(l=>{
    l.classList.toggle('active',l.getAttribute('data-page')===page);
  });
  
  renderPage(page, extra);
}

function renderPage(page, extra){
  const app=document.getElementById('app');
  data=getData();
  switch(page){
    case 'home': app.innerHTML=renderHome(); break;
    case 'policies': app.innerHTML=renderPolicies(); break;
    case 'policy-detail': app.innerHTML=renderPolicyDetail(extra); break;
    case 'members': app.innerHTML=renderMembers(); break;
    case 'member-detail': app.innerHTML=renderMemberDetail(extra); break;
    case 'voicehub': app.innerHTML=renderVoiceHub(); break;
    case 'admin': if(typeof renderAdmin === 'function') { app.innerHTML=renderAdmin(); } else { app.innerHTML='<h2>Admin Not Found</h2>'; } break;
    default: app.innerHTML=renderHome();
  }
  
  if (page === 'home') {
    animateCounters();
  }
  
  initPageInteractions();
  setTimeout(initReveal,100);
}

// Parallax Effect for Member Detail Background
document.addEventListener('mousemove', (e) => {
  if (currentPage === 'member-detail') {
    const x = (e.clientX / window.innerWidth - 0.5) * 50;
    const y = (e.clientY / window.innerHeight - 0.5) * 50;
    const aurora = document.getElementById('aurora-container');
    if (aurora) aurora.style.transform = `translate(${x}px, ${y}px)`;
  }
});

// ===== SCROLL REVEAL =====
function initReveal(){
  const els=document.querySelectorAll('.reveal');
  const observer=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}});
  },{threshold:0.1});
  els.forEach(el=>observer.observe(el));
}

// ===== TOAST =====
function showToast(msg){
  const t=document.getElementById('toast');
  t.textContent=msg;t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),2500);
}

// ===== COUNTER ANIMATION =====
function animateCounters(){
  document.querySelectorAll('.stat-number[data-target]').forEach(el=>{
    const target=parseInt(el.getAttribute('data-target'));
    let current=0;const step=Math.ceil(target/60);
    const timer=setInterval(()=>{
      current+=step;if(current>=target){current=target;clearInterval(timer)}
      el.textContent=current.toLocaleString();
    },20);
  });
}

// ===== HOME PAGE =====
function renderHome(){
  return `
  <div class="page active">
    <section class="hero">
      <div class="hero-aurora"></div>
      <div class="hero-container">
        <div class="hero-content">
          <h1 class="hero-title" style="display: inline-flex; flex-direction: column; align-items: center; text-align: center;">
            <span style="font-size: 1.25em; line-height: 0.95; display: block; filter: drop-shadow(0 0 30px rgba(255,255,255,0.1));">AR</span>
            <span class="green">NEXT GEN</span>
          </h1>
          <p class="hero-subtitle">พลังของเรา เพื่อโรงเรียนที่ดีกว่า</p>
          <p class="hero-desc">ร่วมสร้างสรรค์โรงเรียนอรัญประเทศให้เป็นพื้นที่แห่งการเรียนรู้ การพัฒนา และโอกาสสำหรับทุกคน</p>
          <div class="hero-buttons">
            <button class="btn btn-primary" onclick="navigateTo('policies')">ดูนโยบายของเรา →</button>
            <button class="btn btn-outline" onclick="navigateTo('voicehub')">ร่วมแสดงความคิดเห็น</button>
          </div>
          <div class="hero-socials">
            <span style="font-size:.85rem;color:var(--text2);margin-right:12px;display:flex;align-items:center">ช่องทางการติดต่อ</span>
            ${(data.settings?.councilSocials || []).map(s => { const p=getPlatformInfo(s.platform); return `<a href="${s.url}" target="_blank" title="${p.name}">${p.icon}</a>`}).join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="section container reveal">
      <div class="stats-bar">
        <div class="stat-item"><span class="stat-number" data-target="${data.policies ? data.policies.length : 0}">0</span><span class="stat-label">นโยบายทั้งหมด</span></div>
        <div class="stat-item"><span class="stat-number" data-target="${data.members ? data.members.length : 0}">0</span><span class="stat-label">จำนวนสมาชิกพรรค</span></div>
        <div class="stat-item"><span class="stat-number" data-target="${data.comments ? data.comments.length : 0}">0</span><span class="stat-label">ความคิดเห็น</span></div>
      </div>
    </section>

    <section class="section container reveal">
      <div class="section-label">VISION & MISSION</div>
      <h2 class="section-title">วิสัยทัศน์ของเรา</h2>
      <div class="vision-grid">
        <div class="glass-card vision-card">
          <h3>🎯 วิสัยทัศน์</h3>
          <p>สร้างสภานักเรียนที่โปร่งใส ทันสมัย มีประสิทธิภาพ และเป็นตัวแทนของนักเรียนทุกคนอย่างแท้จริง</p>
        </div>
        <div class="glass-card vision-card">
          <h3>🚀 พันธกิจ</h3>
          <p>ผลักดันนโยบายที่เป็นประโยชน์ สร้างพื้นที่ให้นักเรียนมีส่วนร่วม และพัฒนาคุณภาพชีวิตในโรงเรียนอย่างต่อเนื่อง</p>
        </div>
      </div>
    </section>

    <section class="section container reveal">
      <div class="section-label">POLICIES</div>
      <h2 class="section-title">นโยบายเด่น</h2>
      <p class="section-desc">นโยบายที่เราผลักดันเพื่อพัฒนาโรงเรียนของเรา</p>
      <div class="cards-row">${data.policies.slice(0,4).map(p=>`
        <div class="glass-card policy-card-home">
          ${p.img && p.img.trim() !== "" && p.img !== "images/flower-accent.png" ? `<img src="${p.img}" alt="${p.title}" class="card-img" onerror="this.style.display='none'">` : ''}
          <span class="badge badge-green">${p.category}</span>
          <h3 class="card-title">${p.title}</h3>
          <p class="card-desc">${p.desc}</p>
        </div>`).join('')}
      </div>
    </section>

    <section class="section container reveal">
      <div class="section-label">TEAM</div>
      <h2 class="section-title">สมาชิกสภานักเรียน</h2>
      <p class="section-desc">พบกับทีมงานที่พร้อมทำงานเพื่อพวกเราทุกคน</p>
      <div class="members-row">${data.members.slice(0,4).map(m=>`
        <div class="glass-card member-card-sm" onclick="navigateTo('member-detail',${m.id})" style="cursor:pointer">
          <img src="${m.img}" alt="${m.nickname}">
          <div class="name">${m.nickname}</div>
        </div>`).join('')}
      </div>
    </section>

    <section class="cta-section reveal">
      <div class="cta-glow" style="background:var(--green);left:20%;top:20%"></div>
      <div class="cta-glow" style="background:var(--pink);right:20%;bottom:20%"></div>
      <h2>ร่วมเป็นส่วนหนึ่งกับเรา</h2>
      <p>เสียงของคุณมีค่า — แสดงความคิดเห็น เสนอแนะ หรือติดตามความเคลื่อนไหวของสภานักเรียน</p>
      <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap">
        <a href="#" class="btn btn-primary" data-page="voicehub">แสดงความคิดเห็น</a>
        <a href="#" class="btn btn-outline" data-page="policies">ดูนโยบายทั้งหมด</a>
      </div>
    </section>
  </div>`;
}

// ===== POLICIES PAGE =====
function renderPolicies(){
  return `
  <div class="page active">
    <div class="page-header">
      <div class="section-label">POLICIES</div>
      <h1>นโยบายของเรา</h1>
      <p>นโยบายทั้งหมดที่สภานักเรียนผลักดันเพื่อโรงเรียนของเรา</p>
    </div>
    <div class="container">
      <div class="filter-tabs" id="policy-filters">
        ${data.categories.map((c,i)=>`<button class="filter-tab ${i===0?'active':''}" data-cat="${c}">${c}</button>`).join('')}
      </div>
      <div class="search-box">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input type="text" id="policy-search" placeholder="ค้นหานโยบาย...">
      </div>
      <div class="policies-grid" id="policies-list">
        ${renderPolicyCards(data.policies)}
      </div>
    </div>
  </div>`;
}

function renderPolicyCards(policies){
  return policies.map(p=>`
    <div class="glass-card policy-card reveal">
      ${p.img && p.img.trim() !== "" && p.img !== "images/flower-accent.png" ? `<img src="${p.img}" alt="${p.title}" class="p-img" onerror="this.style.display='none'">` : ''}
      <div class="p-cat">${p.category}</div>
      <h3 class="p-title">${p.title}</h3>
      <p class="p-desc">${p.desc}</p>
      <div class="p-actions">
        <span class="badge badge-green">${p.category}</span>
        <button class="btn btn-outline btn-small" onclick="navigateTo('policy-detail',${p.id})">ดูเพิ่มเติม →</button>
      </div>
    </div>`).join('');
}


// ===== PAGE INTERACTIONS (filters, search, etc.) =====
function initPageInteractions(){
  // Policy filters
  document.querySelectorAll('#policy-filters .filter-tab').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('#policy-filters .filter-tab').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const cat=btn.getAttribute('data-cat');
      const filtered=cat==='ทั้งหมด'?data.policies:data.policies.filter(p=>p.category===cat);
      document.getElementById('policies-list').innerHTML=renderPolicyCards(filtered);
      setTimeout(initReveal,50);
    });
  });
  // Policy search
  const searchInput=document.getElementById('policy-search');
  if(searchInput) searchInput.addEventListener('input',()=>{
    const q=searchInput.value.toLowerCase();
    const filtered=data.policies.filter(p=>p.title.toLowerCase().includes(q)||p.desc.toLowerCase().includes(q));
    document.getElementById('policies-list').innerHTML=renderPolicyCards(filtered);
    setTimeout(initReveal,50);
  });
  // Member filters
  document.querySelectorAll('#member-filters .filter-tab').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('#member-filters .filter-tab').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const cat=btn.getAttribute('data-cat');
      const filtered=cat==='ทั้งหมด'?data.members:data.members.filter(m=>m.category===cat);
      document.getElementById('members-list').innerHTML=renderMemberCards(filtered);
      setTimeout(initReveal,50);
    });
  });
  // Submit comment
  const submitBtn=document.getElementById('submit-comment');
  if(submitBtn) submitBtn.addEventListener('click',()=>{
    const input=document.getElementById('comment-input');
    if(!input.value.trim()){showToast('กรุณาพิมพ์ความคิดเห็น');return}
    data.comments.unshift({id:Date.now(),user:'นักเรียน',initial:'N',text:input.value.trim(),
      date:new Date().toLocaleDateString('th-TH',{day:'numeric',month:'short',year:'numeric'}),votes:0,reply:null});
    setData(data);input.value='';
    document.getElementById('comments-list').innerHTML=renderComments(data.comments);
    showToast('ส่งความคิดเห็นสำเร็จ! ✨');
  });
  // Re-bind data-page links
  document.querySelectorAll('#app [data-page]').forEach(el=>{
    el.addEventListener('click',e=>{e.preventDefault();navigateTo(el.getAttribute('data-page'))});
  });
}

// ===== GORGEOUS WEBSITE PRE-LOADER WITH BLUR =====
function runPreloader(callback) {
  const preloader = document.getElementById('preloader');
  const fill = document.getElementById('preloader-progress-fill');
  const circle = document.getElementById('preloader-progress-circle');
  const percentText = document.getElementById('preloader-percentage');
  const body = document.body;
  
  if (!preloader) {
    if (callback) callback();
    return;
  }
  
  // Blur background content and disable scrolls during load
  body.style.overflow = 'hidden';
  
  let progress = 0;
  const targetRadius = 45;
  const circ = 2 * Math.PI * targetRadius; // 282.74
  
  if (circle) {
    circle.style.strokeDasharray = circ;
    circle.style.strokeDashoffset = circ;
  }
  
  const interval = setInterval(() => {
    // Smooth random incremental progression
    const increment = Math.floor(Math.random() * 8) + 3;
    progress = Math.min(100, progress + increment);
    
    if (fill) fill.style.width = `${progress}%`;
    if (percentText) percentText.textContent = `${progress}%`;
    
    if (circle) {
      const offset = circ - (progress / 100) * circ;
      circle.style.strokeDashoffset = offset;
    }
    
    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        preloader.classList.add('fade-out');
        body.style.overflow = '';
        if (callback) callback();
      }, 500);
    }
  }, 45);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', async ()=>{
  initDotsBackground();
  
  // Play gorgeous preloader first and then gracefully initiate site services
  runPreloader(async () => {
    if (typeof initFirebaseData === 'function') {
      await initFirebaseData();
    }
    initNavbar();
    navigateTo('home');
  });
});
