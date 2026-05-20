// ===== MEMBERS PAGE =====
function renderMembers(){
  return `<div class="page active"><div class="page-header">
    <div class="section-label">MEMBERS</div><h1>สมาชิกสภานักเรียน</h1>
    <p>พบกับทีมงานที่พร้อมทำงานเพื่อพวกเราทุกคน</p></div>
    <div class="container">
    <div class="filter-tabs" id="member-filters">
      ${data.memberCategories.map((c,i)=>`<button class="filter-tab ${i===0?'active':''}" data-cat="${c}">${c}</button>`).join('')}
    </div>
    <div class="members-grid" id="members-list">${renderMemberCards(data.members)}</div>
  </div></div>`;
}
function renderMemberCards(members){
  return members.map(m=>`
    <div class="glass-card member-card reveal" style="position:relative;">
      ${m.isHead ? '<div style="position:absolute; top:-10px; left:50%; transform:translateX(-50%); background:linear-gradient(135deg, var(--green), var(--green2)); color:#000; padding:4px 12px; border-radius:20px; font-size:0.75rem; font-weight:700; box-shadow:0 4px 10px rgba(57,255,133,0.3); z-index:2; white-space:nowrap; letter-spacing:0.5px;">⭐ หัวหน้าฝ่าย</div>' : ''}
      <img src="${m.img}" alt="${m.nickname}" class="m-img" style="${m.isHead ? 'border:2px solid var(--green);' : ''}">
      <div class="m-nick">${m.nickname}</div>
      <div class="m-role">${m.role}</div>
      <div class="m-tags">${m.skills.map(s=>`<span class="m-tag">${s}</span>`).join('')}</div>
      <div class="m-socials">${(m.socials||[]).map(s=>{const p=getPlatformInfo(s.platform);return `<a href="${s.url}" target="_blank" title="${p.name}">${p.icon}</a>`}).join('')}</div>
      <button class="btn btn-outline m-btn" onclick="navigateTo('member-detail',${m.id})">ดูโปรไฟล์</button>
    </div>`).join('');
}

// ===== MEMBER DETAIL =====
function renderMemberDetail(id){
  const mIndex = data.members.findIndex(x=>x.id===id);
  if(mIndex === -1) return '<div class="page active container" style="padding-top:120px"><h2>ไม่พบสมาชิก</h2></div>';
  const m = data.members[mIndex];
  
  const prevId = mIndex > 0 ? data.members[mIndex - 1].id : data.members[data.members.length - 1].id;
  const nextId = mIndex < data.members.length - 1 ? data.members[mIndex + 1].id : data.members[0].id;
  
  return `
  <div class="page active page-member-detail">
    <div class="md-space-bg">
      <div class="md-aurora" id="aurora-container">
        <div class="aurora-glow aurora-1"></div>
        <div class="aurora-glow aurora-2"></div>
        <div class="aurora-glow aurora-3"></div>
        <div class="aurora-glow aurora-4"></div>
      </div>
    </div>
    <div class="md-container">
      <div class="md-top-nav">
        <button class="md-back-btn" onclick="navigateTo('members')" style="position:relative;z-index:20;">← กลับหน้าสมาชิก</button>
      </div>
      
      <div class="md-main-display">
        <button class="md-nav-btn md-prev" onclick="navigateTo('member-detail', ${prevId})" style="position:relative;z-index:20;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        
        <div class="md-portrait-wrapper" style="position:relative;">
          ${m.isHead ? '<div style="position:absolute; top:-10px; left:50%; transform:translateX(-50%); background:linear-gradient(135deg, var(--green), var(--green2)); color:#000; padding:6px 16px; border-radius:24px; font-size:0.9rem; font-weight:700; box-shadow:0 4px 12px rgba(57,255,133,0.4); z-index:10; white-space:nowrap; letter-spacing:0.5px;">⭐ หัวหน้าฝ่าย</div>' : ''}
          <div class="md-portrait" style="${m.isHead ? 'border:3px solid var(--green); padding:4px;' : ''}">
            <img src="${m.img}" alt="${m.nickname}">
          </div>
          <div class="md-name-card">
            <h1 class="md-nickname">${m.nickname}</h1>
            <div class="md-fullname">${m.fullname}</div>
            <div class="md-socials">
              ${(m.socials||[]).map(s=>{const p=getPlatformInfo(s.platform);return `<a href="${s.url}" target="_blank" title="${p.name}">${p.icon}</a>`}).join('')}
            </div>
          </div>
        </div>
        
        <button class="md-nav-btn md-next" onclick="navigateTo('member-detail', ${nextId})" style="position:relative;z-index:20;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </div>
      
      <div class="md-info-cards">
        <div class="md-card">
          <div class="md-card-header">
            <div class="md-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>
            <h3>หน้าที่รับผิดชอบ</h3>
          </div>
          <p>${m.role}</p>
          <div class="md-card-num">01</div>
        </div>
        <div class="md-card">
          <div class="md-card-header">
            <div class="md-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg></div>
            <h3>ประวัติย่อ</h3>
          </div>
          <p>${m.bio}</p>
          <div class="md-card-num">02</div>
        </div>
        <div class="md-card">
          <div class="md-card-header">
            <div class="md-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div>
            <h3>ความถนัด</h3>
          </div>
          <div class="md-tags">${m.skills.map(s=>`<span class="md-tag">${s}</span>`).join('')}</div>
          <div class="md-card-num">03</div>
        </div>
        <div class="md-card">
          <div class="md-card-header">
            <div class="md-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12l4 6-10 13L2 9Z"/></svg></div>
            <h3>จุดเด่น</h3>
          </div>
          <p>${m.strengths}</p>
          <div class="md-card-num">04</div>
        </div>
      </div>
      
      <div class="md-other-members">
        <div class="md-other-header">
          <div>
            <div class="md-other-label">OTHER MEMBERS</div>
            <h2>สมาชิกคนอื่น ๆ</h2>
          </div>
          <div class="md-filters">
            <button class="md-filter-btn active">ทั้งหมด</button>
            <button class="md-filter-btn">ประธาน</button>
            <button class="md-filter-btn">รองประธาน</button>
            <button class="md-filter-btn">กรรมการ</button>
            <button class="md-filter-btn">ฝ่ายต่างๆ</button>
          </div>
          <div class="md-nav-small">
            <button class="md-nav-sm-btn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg></button>
            <button class="md-nav-sm-btn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg></button>
          </div>
        </div>
      </div>
      
    </div>
  </div>`;
}

// ===== POLICY DETAIL =====
function renderPolicyDetail(id){
  const p=data.policies.find(x=>x.id===id);
  if(!p) return '<div class="page active container" style="padding-top:120px"><h2>ไม่พบนโยบาย</h2></div>';
  
  const formatParagraphs = (text) => {
    if (!text) return '';
    return text.split('\n').filter(x=>x.trim()).map(x=>`<p style="margin-bottom: 12px; line-height: 1.8; color: rgba(255,255,255,0.75);">${x}</p>`).join('');
  };

  const hasImage = p.img && p.img.trim() !== "" && p.img !== "images/flower-accent.png";

  return `
  <div class="page active" style="padding-top: 100px; padding-bottom: 80px; min-height: 100vh;">
    <div class="container" style="max-width: 1100px;">
      
      <!-- Back Header -->
      <div style="margin-bottom: 32px;">
        <button onclick="navigateTo('policies')" class="md-back-btn" style="background: none; border: none; padding: 0; display: inline-flex; align-items: center; gap: 8px; color: #a0aab5; font-size: 0.95rem; cursor: pointer; transition: color 0.2s;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          ย้อนกลับหน้านโยบาย
        </button>
      </div>

      <!-- Main Banner / Cover Card -->
      <div class="glass-card" style="padding: 40px; border-radius: 24px; background: linear-gradient(135deg, rgba(20,25,30,0.8), rgba(10,12,15,0.9)); border: 1px solid rgba(255,255,255,0.06); box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5); margin-bottom: 32px; overflow: hidden; position: relative;">
        <!-- background accent glows -->
        <div style="position: absolute; top: -50px; right: -50px; width: 250px; height: 250px; background: rgba(57,255,133,0.08); filter: blur(60px); border-radius: 50%; pointer-events: none;"></div>
        <div style="position: absolute; bottom: -50px; left: -50px; width: 200px; height: 200px; background: rgba(0,240,255,0.05); filter: blur(50px); border-radius: 50%; pointer-events: none;"></div>
        
        <div style="display: flex; gap: 32px; flex-direction: row; align-items: center; justify-content: space-between; flex-wrap: wrap;">
          <div style="flex: 1; min-width: 280px; position: relative; z-index: 2;">
            <span style="display: inline-flex; align-items: center; padding: 6px 14px; background: rgba(57,255,133,0.1); border: 1px solid rgba(57,255,133,0.2); border-radius: 30px; font-size: 0.8rem; font-weight: 600; color: var(--green); letter-spacing: 0.5px; margin-bottom: 16px;">
              📁 หมวดหมู่: ${p.category}
            </span>
            <h1 style="font-size: 2.2rem; font-weight: 700; color: #ffffff; line-height: 1.35; margin-bottom: 16px; text-shadow: 0 4px 20px rgba(0,0,0,0.4);">${p.title}</h1>
            <p style="font-size: 1.05rem; color: #a0aab5; line-height: 1.7; display: flex; align-items: center; gap: 8px;">
              <span style="display: inline-block; width: 8px; height: 8px; background: var(--green); border-radius: 50%;"></span>
              ร่วมสร้างสรรค์เพื่อโรงเรียนที่ดีขึ้นโดย สภานักเรียน
            </p>
          </div>
          ${hasImage ? `
          <div style="width: 320px; height: 200px; border-radius: 16px; overflow: hidden; position: relative; border: 1px solid rgba(255,255,255,0.08); box-shadow: 0 15px 30px rgba(0,0,0,0.3); z-index: 2; flex-shrink: 0; background: rgba(0,0,0,0.4);">
            <img src="${p.img}" alt="${p.title}" style="width: 100%; height: 100%; object-fit: cover;">
          </div>` : ''}
        </div>
      </div>

      <!-- Bento Grid for categories organization -->
      <div style="display: grid; grid-template-columns: repeat(12, 1fr); gap: 24px;" id="policy-bento-grid">
        
        <!-- Pillar 1: General Details -->
        <div class="glass-card" style="grid-column: span ${(p.purpose || p.benefits) ? '7' : '12'}; padding: 32px; border-radius: 20px; background: rgba(20,22,25,0.75); border: 1px solid rgba(255,255,255,0.04); display: flex; flex-direction: column; justify-content: flex-start;">
          <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 20px; border-bottom: 1px solid rgba(255,255,255,0.06); padding-bottom: 14px;">
            <div style="width: 36px; height: 36px; border-radius: 50%; background: rgba(57,255,133,0.1); border: 1px solid rgba(57,255,133,0.3); display: flex; align-items: center; justify-content: center; color: var(--green);">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            </div>
            <h2 style="font-size: 1.25rem; font-weight: 600; color: #fff; margin: 0;">รายละเอียดนโยบาย</h2>
          </div>
          <div style="font-size: 0.98rem; color: #a0aab5; line-height: 1.8; flex: 1;">
            ${formatParagraphs(p.desc || 'ไม่มีรายละเอียดเพิ่มเติมสำหรับนโยบายนี้')}
          </div>
        </div>

        <!-- Col 2: Purpose & Benefits -->
        ${p.purpose || p.benefits ? `
        <div style="grid-column: span 5; display: flex; flex-direction: column; gap: 24px;" id="policy-sidebar-bento">
          
          <!-- Pillar 2: Purpose -->
          ${p.purpose ? `
          <div class="glass-card" style="padding: 28px; border-radius: 20px; background: rgba(20,22,25,0.75); border: 1px solid rgba(255,255,255,0.04); flex: 1;">
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 16px; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 10px;">
              <span style="font-size: 1.2rem;">🎯</span>
              <h3 style="font-size: 1.1rem; font-weight: 600; color: var(--green); margin: 0;">ทำเพื่ออะไร? (วัตถุประสงค์)</h3>
            </div>
            <p style="font-size: 0.95rem; color: rgba(255,255,255,0.8); line-height: 1.7; position: relative; padding-left: 14px;">
              <span style="position: absolute; left: 0; color: var(--green); font-weight: bold;">•</span>
              ${p.purpose}
            </p>
          </div>` : ''}

          <!-- Pillar 3: Benefits -->
          ${p.benefits ? `
          <div class="glass-card" style="padding: 28px; border-radius: 20px; background: rgba(57,255,133,0.03); border: 1px solid rgba(57,255,133,0.12); border-left: 4px solid var(--green); flex: 1;">
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 16px; border-bottom: 1px solid rgba(57,255,133,0.1); padding-bottom: 10px;">
              <span style="font-size: 1.2rem;">🎁</span>
              <h3 style="font-size: 1.1rem; font-weight: 600; color: #fff; margin: 0;">ประโยชน์ที่นักเรียนจะได้รับ</h3>
            </div>
            <p style="font-size: 0.95rem; color: rgba(255,255,255,0.8); line-height: 1.7; position: relative; padding-left: 14px;">
              <span style="position: absolute; left: 0; color: var(--green); font-weight: bold;">✔</span>
              ${p.benefits}
            </p>
          </div>` : ''}

        </div>` : ''}

      </div>
    </div>

    <!-- Inject responsive css -->
    <style>
      @media (max-width: 768px) {
        #policy-bento-grid {
          grid-template-columns: 1fr !important;
        }
        #policy-bento-grid > div {
          grid-column: span 12 !important;
        }
        #policy-sidebar-bento {
          grid-column: span 12 !important;
        }
      }
    </style>
  </div>`;
}

// ===== VOICEHUB PAGE =====
function renderVoiceHub(){
  return `<div class="page active"><div class="page-header">
    <div class="section-label">VOICE HUB</div><h1>ความคิดเห็นและการมีส่วนร่วม</h1>
    <p>เสียงของคุณ สำคัญกับการเปลี่ยนแปลง</p></div>
    <div class="container"><div class="voice-layout">
    <div class="voice-main">
      <div class="comment-form glass-card">
        <textarea id="comment-input" placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."></textarea>
        <div class="form-actions">
          <span style="font-size:.75rem;color:var(--text2)">ไม่จำเป็นต้องใส่ชื่อจริง</span>
          <button class="btn btn-primary" id="submit-comment">ส่งความคิดเห็น</button>
        </div>
      </div>
      <div class="filter-tabs" style="justify-content:flex-start;margin-bottom:20px">
        <button class="filter-tab active">ทั้งหมด</button><button class="filter-tab">ล่าสุด</button>
        <button class="filter-tab">ยอดนิยม</button>
      </div>
      <div id="comments-list">${renderComments(data.comments)}</div>
    </div>
    <div class="voice-sidebar">
      <h3>วิธีแสดงความคิดเห็น</h3>
      <div class="guide-card glass-card">
        <div class="guide-step"><div class="step-num">1</div><div class="step-text">พิมพ์ข้อความที่ต้องการเสนอ</div></div>
        <div class="guide-step"><div class="step-num">2</div><div class="step-text">กดปุ่มส่งความคิดเห็น</div></div>
        <div class="guide-step"><div class="step-num">3</div><div class="step-text">สภานักเรียนจะรับเรื่องและตอบกลับ</div></div>
      </div>
      <h3>สถิติการมีส่วนร่วม</h3>
      <div class="glass-card" style="text-align:center;padding:20px">
        <div style="font-size:2rem;font-weight:700;color:var(--green)">${data.comments.length}</div>
        <div style="font-size:.8rem;color:var(--text2)">ความคิดเห็นทั้งหมด</div>
      </div>
    </div>
  </div></div></div>`;
}
function renderComments(comments){
  return comments.map(c=>`
    <div class="comment-card">
      <div class="comment-header">
        <div class="comment-avatar">${c.initial}</div>
        <div><div class="comment-user">${c.user}</div><div class="comment-date">${c.date}</div></div>
      </div>
      <div class="comment-body">${c.text}</div>
      <div class="comment-actions">
        <button onclick="voteComment('${c.id}')">👍 <span id="vote-${c.id}">${c.votes}</span></button>
        <button>💬 ตอบกลับ</button>
      </div>
      ${c.reply?`<div class="comment-reply"><div class="reply-label">สภานักเรียนตอบกลับ</div><p>${c.reply}</p></div>`:''}
    </div>`).join('');
}
function voteComment(id){
  const c=data.comments.find(x=>String(x.id)===String(id));
  if(c){c.votes++;setData(data);document.getElementById('vote-'+id).textContent=c.votes;showToast('ขอบคุณสำหรับ vote!')}
}
