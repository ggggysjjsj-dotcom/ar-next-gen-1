let adminState = {
    isLoggedIn: false,
    currentSection: 'dashboard',
    editingId: null,
    socials: [],
    base64Image: ''
};

function renderAdmin() {
    if (!adminState.isLoggedIn) {
        return `
        <div class="page active" style="min-height: 100vh; display: flex; align-items: center; justify-content: center; background: radial-gradient(circle at 50% 50%, rgba(57,255,133,0.1), transparent 50%);">
            <div class="admin-login glass-card">
                <div style="margin-bottom: 30px;">
                    <span class="logo-icon" style="font-size: 1.5rem; color: var(--green);">✦</span>
                    <h2 style="font-size: 1.5rem;">AR NEXT GEN<br><span style="color: var(--green); font-size: 1.2rem;">Admin Panel</span></h2>
                </div>
                <p>กรุณาใส่รหัสผ่านเพื่อเข้าสู่ระบบหลังบ้าน</p>
                <input type="password" id="admin-pass" placeholder="รหัสผ่าน (demo: admin)" style="width: 100%; padding: 12px 16px; background: rgba(0,0,0,0.2); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 8px; color: var(--text); font-family: inherit; margin-bottom: 20px;">
                <button class="btn btn-primary" onclick="tryAdminLogin()" style="width: 100%;">เข้าสู่ระบบ</button>
            </div>
        </div>
        `;
    }

    return `
    <div class="page active admin-layout" style="display: grid; grid-template-columns: 260px 1fr; min-height: 100vh; padding-top: 60px;">
        <aside class="admin-sidebar" style="display: flex; flex-direction: column; padding: 24px; background: rgba(20, 20, 25, 0.6); backdrop-filter: blur(16px); border-right: 1px solid rgba(255, 255, 255, 0.08);">
            <div class="sidebar-header" style="display: flex; align-items: center; gap: 12px; margin-bottom: 40px;">
                <span class="logo-icon">✦</span>
                <div>
                    <div style="font-weight: 700; font-size: 1.1rem;">AR NEXT GEN</div>
                    <div style="font-size: 0.8rem; color: var(--text2);">Admin Panel</div>
                </div>
            </div>
            
            <nav style="flex: 1; display: flex; flex-direction: column; gap: 8px;">
                <a href="#" class="as-link ${adminState.currentSection === 'dashboard' ? 'active' : ''}" onclick="event.preventDefault(); switchAdminSection('dashboard')">📊 แดชบอร์ด</a>
                <a href="#" class="as-link ${adminState.currentSection === 'members' ? 'active' : ''}" onclick="event.preventDefault(); switchAdminSection('members')">👥 สมาชิกสภา</a>
                <a href="#" class="as-link ${adminState.currentSection === 'policies' ? 'active' : ''}" onclick="event.preventDefault(); switchAdminSection('policies')">📋 นโยบาย</a>
                <a href="#" class="as-link ${adminState.currentSection === 'comments' ? 'active' : ''}" onclick="event.preventDefault(); switchAdminSection('comments')">💬 ความคิดเห็น</a>
                <a href="#" class="as-link ${adminState.currentSection === 'settings' ? 'active' : ''}" onclick="event.preventDefault(); switchAdminSection('settings')">⚙️ ตั้งค่า</a>
            </nav>
            
            <div style="margin-top: 40px;">
                <button class="btn btn-danger" onclick="logoutAdmin()" style="width: 100%;">ออกจากระบบ</button>
            </div>
        </aside>

        <main class="admin-content" style="padding: 30px 40px; overflow-y: auto;">
            <header style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px;">
                <h1 style="font-size: 1.8rem; font-weight: 600;">${getSectionTitle()}</h1>
                <div style="display: flex; align-items: center; gap: 12px; background: rgba(30, 30, 38, 0.7); padding: 8px 16px; border-radius: 20px; border: 1px solid rgba(255, 255, 255, 0.08);">
                    <span>Admin</span>
                    <div style="width: 32px; height: 32px; background: var(--green); color: #000; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700;">A</div>
                </div>
            </header>
            
            <div id="admin-main-content">
                ${renderAdminContent()}
            </div>
        </main>
        
        <div id="admin-modal-overlay" style="position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(4px); display: none; align-items: center; justify-content: center; z-index: 10000; opacity: 0; transition: opacity 0.3s;"></div>
    </div>
    `;
}

function getSectionTitle() {
    switch (adminState.currentSection) {
        case 'dashboard': return 'แดชบอร์ด';
        case 'members': return 'สมาชิกสภา';
        case 'policies': return 'นโยบาย';
        case 'comments': return 'ความคิดเห็น';
        case 'settings': return 'ตั้งค่า';
        default: return 'Admin';
    }
}

function tryAdminLogin() {
    const p = document.getElementById('admin-pass').value;
    if (p === 'admin') {
        adminState.isLoggedIn = true;
        showToast('เข้าสู่ระบบสำเร็จ');
        document.getElementById('app').innerHTML = renderAdmin();
    } else {
        showToast('รหัสผ่านไม่ถูกต้อง');
    }
}

function logoutAdmin() {
    adminState.isLoggedIn = false;
    document.getElementById('app').innerHTML = renderAdmin();
}

function switchAdminSection(section) {
    adminState.currentSection = section;
    document.getElementById('app').innerHTML = renderAdmin();
}

function renderAdminContent() {
    switch (adminState.currentSection) {
        case 'dashboard': return renderAdminDashboard();
        case 'members': return renderAdminMembers();
        case 'policies': return renderAdminPolicies();
        case 'comments': return renderAdminComments();
        case 'settings': return renderAdminSettings();
    }
}

function renderAdminDashboard() {
    return `
        <div class="admin-stats">
            <div class="admin-stat-card">
                <div class="as-num">${data.members.length}</div>
                <div class="as-label">สมาชิกทั้งหมด</div>
            </div>
            <div class="admin-stat-card">
                <div class="as-num">${data.policies.length}</div>
                <div class="as-label">นโยบายทั้งหมด</div>
            </div>
            <div class="admin-stat-card">
                <div class="as-num">${data.comments.length}</div>
                <div class="as-label">ความคิดเห็น</div>
            </div>
        </div>
        <div class="glass-card" style="padding: 24px;">
            <h3 style="margin-bottom: 16px;">ภาพรวมระบบ</h3>
            <p style="color: var(--text2);">ยินดีต้อนรับสู่ระบบจัดการหลังบ้าน AR NEXT GEN ข้อมูลทั้งหมดที่คุณแก้ไขที่นี่จะถูกแสดงผลบนหน้าเว็บไซต์หลักโดยอัตโนมัติ</p>
        </div>
    `;
}

function renderAdminMembers() {
    return `
        <div class="admin-toolbar" style="margin-bottom: 24px;">
            <div style="color: var(--text2)">จัดการโปรไฟล์สมาชิก และช่องทางการติดต่อ</div>
            <button class="btn btn-primary" onclick="openMemberModal()">+ เพิ่มสมาชิกใหม่</button>
        </div>
        <div class="glass-card" style="overflow-x: auto; padding: 0;">
            <table class="admin-table">
                <thead>
                    <tr><th>ชื่อ-นามสกุล</th><th>หมวด</th><th>การติดต่อ</th><th>จัดการ</th></tr>
                </thead>
                <tbody>
                    ${data.members.map(m => `
                        <tr>
                            <td>
                                <div style="display:flex;align-items:center;gap:12px">
                                    <img src="${m.img}" style="width:40px;height:40px;border-radius:50%;object-fit:cover;background:#333;${m.isHead ? 'border:2px solid var(--green)' : ''}">
                                    <div>
                                        <div style="font-weight:500; font-size:0.95rem; display:flex; align-items:center; gap:6px;">
                                            ${m.fullname}
                                            ${m.isHead ? '<span style="font-size:0.65rem; background:rgba(57,255,133,0.15); color:var(--green); padding:2px 8px; border-radius:12px; border:1px solid rgba(57,255,133,0.3);">หัวหน้าฝ่าย</span>' : ''}
                                        </div>
                                        <div style="font-size:0.75rem;color:var(--text2)">${m.nickname}</div>
                                    </div>
                                </div>
                            </td>
                            <td><span class="badge badge-green">${m.category}</span></td>
                            <td>${(m.socials || []).length} ช่องทาง</td>
                            <td>
                                <div class="action-btns">
                                    <button class="btn-edit" onclick="openMemberModal('${m.id}')">แก้ไข</button>
                                    <button class="btn-del" onclick="deleteItem('members', '${m.id}')">ลบ</button>
                                </div>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function openMemberModal(id = null) {
    adminState.editingId = id;
    let m = id ? data.members.find(x => String(x.id) === String(id)) : null;
    adminState.socials = m && m.socials ? [...m.socials] : [];
    adminState.base64Image = m ? m.img : '';

    const modalHtml = `
        <div class="glass-card" style="width: 100%; max-width: 600px; max-height: 90vh; overflow-y: auto; padding: 32px; position: relative; background: #15151a;">
            <button class="close-btn" onclick="closeAdminModal()" style="position: absolute; top: 24px; right: 24px; background: transparent; border: none; color: var(--text2); font-size: 1.2rem; cursor: pointer;">✕</button>
            <h3 style="margin-bottom: 24px; font-size: 1.4rem;">${m ? 'แก้ไขโปรไฟล์สมาชิก' : 'เพิ่มสมาชิกใหม่'}</h3>
            
            <div style="margin-bottom: 20px;">
                <label style="display: block; margin-bottom: 8px; color: var(--text2); font-size: 0.9rem;">รูปภาพประจำตัวสมาชิก</label>
                <div style="display: flex; gap: 16px; align-items: flex-start; flex-direction: column;">
                    <div style="display: flex; gap: 16px; align-items: center; width: 100%;">
                        <div id="member-img-preview" style="width: 80px; height: 80px; border-radius: 8px; background: rgba(0,0,0,0.3); border: 1px dashed rgba(255,255,255,0.08); display: flex; align-items: center; justify-content: center; overflow: hidden; flex-shrink: 0;">
                            ${adminState.base64Image ? `<img src="${adminState.base64Image}" style="width:100%;height:100%;object-fit:cover;">` : '<span style="color:var(--text2);font-size:0.8rem;">ไม่มีรูป</span>'}
                        </div>
                        <div style="flex: 1;">
                            <input type="file" id="member-img-upload" accept="image/*" style="display:none" onchange="handleAdminImageUpload(event, 'member')">
                            <button class="btn btn-outline btn-small" onclick="document.getElementById('member-img-upload').click()">📤 อัปโหลดไฟล์รูปภาพ</button>
                            <div style="font-size:0.75rem;color:var(--text2);margin-top:6px">รองรับ JPG, PNG สูงสุด 2MB</div>
                        </div>
                    </div>
                    <div style="width: 100%;">
                        <label style="display: block; margin-bottom: 6px; color: var(--text2); font-size: 0.8rem;">หรือ ใส่ URL ของรูปภาพ / พาธไฟล์:</label>
                        <input type="text" id="member-img-url" value="${m && m.img ? m.img : ''}" placeholder="เช่น https://... หรือ images/member-1.png" style="width:100%;padding:12px 16px;background:rgba(0,0,0,0.2);border:1px solid rgba(255,255,255,0.08);border-radius:12px;color:var(--text);" oninput="handleAdminImageUrlChange(this.value, 'member')">
                    </div>
                </div>
            </div>

            <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
                <div><label style="display:block;margin-bottom:8px;color:var(--text2);font-size:0.9rem;">ชื่อเล่น</label><input id="m-nick" value="${m ? m.nickname : ''}" style="width:100%;padding:12px 16px;background:rgba(0,0,0,0.2);border:1px solid rgba(255,255,255,0.08);border-radius:8px;color:var(--text);"></div>
                <div><label style="display:block;margin-bottom:8px;color:var(--text2);font-size:0.9rem;">ชื่อ-นามสกุลจริง</label><input id="m-full" value="${m ? m.fullname : ''}" style="width:100%;padding:12px 16px;background:rgba(0,0,0,0.2);border:1px solid rgba(255,255,255,0.08);border-radius:8px;color:var(--text);"></div>
            </div>
            
            <div style="margin-bottom: 20px;">
                <label style="display:block;margin-bottom:8px;color:var(--text2);font-size:0.9rem;">หมวดหมู่</label>
                <select id="m-cat" style="width:100%;padding:12px 16px;background:rgba(0,0,0,0.2);border:1px solid rgba(255,255,255,0.08);border-radius:8px;color:var(--text);">
                    ${data.memberCategories.slice(1).map(c => `<option ${m && m.category === c ? 'selected' : ''}>${c}</option>`).join('')}
                </select>
            </div>

            <div style="margin-bottom: 20px; padding: 12px 16px; background: rgba(57, 255, 133, 0.05); border: 1px solid rgba(57, 255, 133, 0.2); border-radius: 8px;">
                <label style="display:flex;align-items:center;gap:10px;cursor:pointer;">
                    <input type="checkbox" id="m-is-head" ${m && m.isHead ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--green);">
                    <span style="color:var(--green);font-weight:500;">ตั้งเป็นหัวหน้าฝ่าย / ผู้ดูแลหลักของหมวดหมู่นี้</span>
                </label>
            </div>

            <div style="margin-bottom: 20px;"><label style="display:block;margin-bottom:8px;color:var(--text2);font-size:0.9rem;">หน้าที่หลัก</label><input id="m-role" value="${m ? m.role : ''}" style="width:100%;padding:12px 16px;background:rgba(0,0,0,0.2);border:1px solid rgba(255,255,255,0.08);border-radius:8px;color:var(--text);"></div>
            <div style="margin-bottom: 20px;"><label style="display:block;margin-bottom:8px;color:var(--text2);font-size:0.9rem;">ประวัติย่อ</label><textarea id="m-bio" style="width:100%;padding:12px 16px;background:rgba(0,0,0,0.2);border:1px solid rgba(255,255,255,0.08);border-radius:8px;color:var(--text);min-height:100px;">${m ? m.bio : ''}</textarea></div>
            
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
                <div><label style="display:block;margin-bottom:8px;color:var(--text2);font-size:0.9rem;">ทักษะ (คั่นด้วยลูกน้ำ)</label><input id="m-skills" value="${m ? m.skills.join(', ') : ''}" style="width:100%;padding:12px 16px;background:rgba(0,0,0,0.2);border:1px solid rgba(255,255,255,0.08);border-radius:8px;color:var(--text);"></div>
                <div><label style="display:block;margin-bottom:8px;color:var(--text2);font-size:0.9rem;">จุดเด่น</label><input id="m-strengths" value="${m ? m.strengths : ''}" style="width:100%;padding:12px 16px;background:rgba(0,0,0,0.2);border:1px solid rgba(255,255,255,0.08);border-radius:8px;color:var(--text);"></div>
            </div>

            <div style="background: rgba(0,0,0,0.2); padding: 16px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.08); margin-bottom: 20px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 16px;">
                    <label style="margin:0; font-weight:500; color:var(--text)">ช่องทางการติดต่อ (Social Links)</label>
                    <button class="btn btn-outline btn-small" onclick="addAdminSocialRow()">+ เพิ่มช่องทาง</button>
                </div>
                <div id="admin-socials-container">
                    ${renderAdminSocialRows()}
                </div>
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 32px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,0.08);">
                <button class="btn btn-outline" onclick="closeAdminModal()">ยกเลิก</button>
                <button class="btn btn-primary" onclick="saveAdminMember()">บันทึกข้อมูล</button>
            </div>
        </div>
    `;
    
    showAdminModal(modalHtml);
}

function handleAdminImageUrlChange(value, type) {
    adminState.base64Image = value.trim();
    const targetId = type === 'member' ? 'member-img-preview' : 'policy-img-preview';
    const previewEl = document.getElementById(targetId);
    if (previewEl) {
        if (value.trim()) {
            previewEl.innerHTML = `<img src="${value.trim()}" style="width:100%;height:100%;object-fit:cover;" onerror="this.parentNode.innerHTML='<span style=\\'color:var(--pink);font-size:0.75rem;text-align:center;padding:4px;\\'>รูปภาพเสีย / URL ผิดพลาด</span>'">`;
        } else {
            previewEl.innerHTML = `<span style="color:var(--text2);font-size:0.8rem;">ไม่มีรูป</span>`;
        }
    }
}

function handleAdminImageUpload(event, type) {
    const file = event.target.files[0];
    if (file) {
        if (file.size > 2 * 1024 * 1024) {
            showToast('ไฟล์ขนาดใหญ่เกินไป (รองรับไม่เกิน 2MB)');
            return;
        }
        const reader = new FileReader();
        reader.onload = function(e) {
            adminState.base64Image = e.target.result;
            const targetId = type === 'member' ? 'member-img-preview' : 'policy-img-preview';
            const previewEl = document.getElementById(targetId);
            if (previewEl) {
                previewEl.innerHTML = `<img src="${adminState.base64Image}" style="width:100%;height:100%;object-fit:cover;">`;
            }
            const urlInputId = type === 'member' ? 'member-img-url' : 'policy-img-url';
            const urlInput = document.getElementById(urlInputId);
            if (urlInput) {
                urlInput.value = "[ไฟล์รูปภาพที่อัปโหลด]";
            }
        };
        reader.readAsDataURL(file);
    }
}

function renderAdminSocialRows() {
    if (adminState.socials.length === 0) return '<div style="color:var(--text2);font-size:0.85rem;text-align:center;padding:12px 0;">ยังไม่มีช่องทางการติดต่อ</div>';
    
    return adminState.socials.map((s, index) => `
        <div style="display: flex; gap: 12px; margin-bottom: 12px; align-items: center;">
            <select style="width: 150px; padding: 8px 12px; background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; color: var(--text);" onchange="updateAdminSocialP(${index}, this.value)">
                ${Object.keys(PLATFORMS).map(k => `<option value="${k}" ${s.platform === k ? 'selected' : ''}>${PLATFORMS[k].name}</option>`).join('')}
            </select>
            <input type="text" value="${s.url}" placeholder="URL" style="flex: 1; padding: 8px 12px; background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; color: var(--text);" onchange="updateAdminSocialU(${index}, this.value)">
            <button class="btn btn-danger btn-small" onclick="removeAdminSocialRow(${index})" style="padding: 10px;">✕</button>
        </div>
    `).join('');
}

function addAdminSocialRow() {
    adminState.socials.push({ platform: 'facebook', url: '' });
    document.getElementById('admin-socials-container').innerHTML = renderAdminSocialRows();
}

function removeAdminSocialRow(index) {
    adminState.socials.splice(index, 1);
    document.getElementById('admin-socials-container').innerHTML = renderAdminSocialRows();
}

function updateAdminSocialP(index, value) { adminState.socials[index].platform = value; }
function updateAdminSocialU(index, value) { adminState.socials[index].url = value; }

function saveAdminMember() {
    const urlInput = document.getElementById('member-img-url');
    let imgVal = adminState.base64Image;
    if (urlInput && urlInput.value.trim() !== "[ไฟล์รูปภาพที่อัปโหลด]" && urlInput.value.trim() !== "") {
        imgVal = urlInput.value.trim();
    }

    const obj = {
        nickname: document.getElementById('m-nick').value.trim(),
        fullname: document.getElementById('m-full').value.trim(),
        position: document.getElementById('m-pos') ? document.getElementById('m-pos').value.trim() : document.getElementById('m-cat').value,
        category: document.getElementById('m-cat').value,
        isHead: document.getElementById('m-is-head').checked,
        role: document.getElementById('m-role').value.trim(),
        bio: document.getElementById('m-bio').value.trim(),
        skills: document.getElementById('m-skills').value.split(',').map(s => s.trim()).filter(Boolean),
        strengths: document.getElementById('m-strengths').value.trim(),
        socials: adminState.socials.filter(s => s.url.trim() !== ''),
        img: imgVal || 'images/member-1.png'
    };
    
    if (!obj.fullname || !obj.nickname) { showToast('กรุณากรอกชื่อ'); return; }

    if (adminState.editingId) {
        const index = data.members.findIndex(x => String(x.id) === String(adminState.editingId));
        if (index >= 0) {
            obj.id = adminState.editingId;
            data.members[index] = obj;
        }
    } else {
        obj.id = Date.now();
        data.members.push(obj);
    }
    
    setData(data);
    closeAdminModal();
    document.getElementById('app').innerHTML = renderAdmin();
    showToast('บันทึกข้อมูลสมาชิกสำเร็จ');
}

function renderAdminPolicies() {
    return `
        <div class="admin-toolbar" style="margin-bottom: 24px;">
            <div style="color: var(--text2)">จัดการนโยบายสภา</div>
            <button class="btn btn-primary" onclick="openPolicyModal()">+ เพิ่มนโยบาย</button>
        </div>
        <div class="glass-card" style="overflow-x: auto; padding: 0;">
            <table class="admin-table">
                <thead>
                    <tr><th>ชื่อนโยบาย</th><th>หมวดหมู่</th><th>คำอธิบาย</th><th>จัดการ</th></tr>
                </thead>
                <tbody>
                    ${data.policies.map(p => `
                        <tr>
                            <td style="font-weight:500">${p.title}</td>
                            <td><span class="badge badge-green">${p.category}</span></td>
                            <td style="color:var(--text2);font-size:0.9rem;max-width:300px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.desc}</td>
                            <td>
                                <div class="action-btns">
                                    <button class="btn-edit" onclick="openPolicyModal('${p.id}')">แก้ไข</button>
                                    <button class="btn-del" onclick="deleteItem('policies', '${p.id}')">ลบ</button>
                                </div>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function openPolicyModal(id = null) {
    adminState.editingId = id;
    let p = id ? data.policies.find(x => String(x.id) === String(id)) : null;
    
    const modalHtml = `
        <div class="glass-card" style="width: 100%; max-width: 600px; max-height: 90vh; overflow-y: auto; padding: 32px; position: relative; background: #15151a;">
            <button class="close-btn" onclick="closeAdminModal()" style="position: absolute; top: 24px; right: 24px; background: transparent; border: none; color: var(--text2); font-size: 1.2rem; cursor: pointer;">✕</button>
            <h3 style="margin-bottom: 24px; font-size: 1.4rem;">${p ? 'แก้ไขนโยบาย' : 'เพิ่มนโยบายใหม่'}</h3>
            
            <div style="margin-bottom:20px;"><label style="display:block;margin-bottom:8px;color:var(--text2);font-size:0.9rem;">ชื่อนโยบาย</label><input id="p-title" value="${p ? p.title : ''}" style="width:100%;padding:12px 16px;background:rgba(0,0,0,0.2);border:1px solid rgba(255,255,255,0.08);border-radius:8px;color:var(--text);"></div>
            <div style="margin-bottom:20px;"><label style="display:block;margin-bottom:8px;color:var(--text2);font-size:0.9rem;">หมวดหมู่</label>
                <select id="p-cat" style="width:100%;padding:12px 16px;background:rgba(0,0,0,0.2);border:1px solid rgba(255,255,255,0.08);border-radius:8px;color:var(--text);">
                    ${data.categories.slice(1).map(c => `<option ${p && p.category === c ? 'selected' : ''}>${c}</option>`).join('')}
                </select>
            </div>
            <div style="margin-bottom:20px;"><label style="display:block;margin-bottom:8px;color:var(--text2);font-size:0.9rem;">รายละเอียดนโยบาย</label><textarea id="p-desc" style="width:100%;padding:12px 16px;background:rgba(0,0,0,0.2);border:1px solid rgba(255,255,255,0.08);border-radius:8px;color:var(--text);min-height:80px;">${p ? p.desc : ''}</textarea></div>
            <div style="margin-bottom:20px;"><label style="display:block;margin-bottom:8px;color:var(--text2);font-size:0.9rem;">ทำเพื่ออะไร?</label><textarea id="p-purpose" style="width:100%;padding:12px 16px;background:rgba(0,0,0,0.2);border:1px solid rgba(255,255,255,0.08);border-radius:8px;color:var(--text);min-height:80px;">${p && p.purpose ? p.purpose : ''}</textarea></div>
            <div style="margin-bottom:20px;"><label style="display:block;margin-bottom:8px;color:var(--text2);font-size:0.9rem;">นักเรียนได้ประโยชน์อะไร?</label><textarea id="p-benefits" style="width:100%;padding:12px 16px;background:rgba(0,0,0,0.2);border:1px solid rgba(255,255,255,0.08);border-radius:8px;color:var(--text);min-height:80px;">${p && p.benefits ? p.benefits : ''}</textarea></div>
            
            <div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 32px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,0.08);">
                <button class="btn btn-outline" onclick="closeAdminModal()">ยกเลิก</button>
                <button class="btn btn-primary" onclick="saveAdminPolicy()">บันทึกข้อมูล</button>
            </div>
        </div>
    `;
    showAdminModal(modalHtml);
}

function saveAdminPolicy() {
    let oldImg = '';
    if (adminState.editingId) {
        const oldP = data.policies.find(x => String(x.id) === String(adminState.editingId));
        if (oldP && oldP.img) oldImg = oldP.img;
    }

    const obj = {
        title: document.getElementById('p-title').value.trim(),
        category: document.getElementById('p-cat').value,
        desc: document.getElementById('p-desc').value.trim(),
        purpose: document.getElementById('p-purpose').value.trim(),
        benefits: document.getElementById('p-benefits').value.trim(),
        img: oldImg
    };
    if (!obj.title) return showToast('กรุณากรอกชื่อนโยบาย');
    
    if (adminState.editingId) {
        const idx = data.policies.findIndex(x => String(x.id) === String(adminState.editingId));
        if (idx >= 0) { obj.id = adminState.editingId; data.policies[idx] = obj; }
    } else {
        obj.id = Date.now(); data.policies.push(obj);
    }
    setData(data); closeAdminModal(); document.getElementById('app').innerHTML = renderAdmin(); showToast('บันทึกนโยบายสำเร็จ');
}

function renderAdminComments() {
    return `
        <div class="admin-toolbar" style="margin-bottom:24px;"><div style="color: var(--text2)">ความคิดเห็นจากนักเรียน (เรียงตามล่าสุด)</div></div>
        <div style="display:flex;flex-direction:column;gap:16px;">
            ${data.comments.map(c => `
                <div class="glass-card" style="padding:20px;">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;">
                        <div>
                            <span style="font-weight:600;font-size:1.1rem;margin-right:8px">${c.user}</span>
                            <span style="color:var(--text2);font-size:0.85rem">${c.date} · 👍 ${c.votes} โหวต</span>
                        </div>
                        <button class="btn-del" onclick="deleteItem('comments', '${c.id}')">ลบ</button>
                    </div>
                    <p style="font-size:1.05rem;line-height:1.6;margin-bottom:16px;">${c.text}</p>
                    
                    <div style="background:rgba(0,0,0,0.2);padding:16px;border-radius:8px;border-left:3px solid var(--green)">
                        <div style="color:var(--green);font-size:0.85rem;margin-bottom:8px;font-weight:500;">การตอบกลับจากสภา:</div>
                        ${c.reply ? `
                            <p style="margin-bottom:12px;">${c.reply}</p>
                            <button class="btn btn-outline btn-small" onclick="openReplyModal(${c.id})">แก้ไขคำตอบ</button>
                        ` : `
                            <button class="btn btn-outline btn-small" onclick="openReplyModal(${c.id})">เขียนตอบกลับ</button>
                        `}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function openReplyModal(id) {
    adminState.editingId = id;
    const c = data.comments.find(x => x.id === id);
    if (!c) return;
    
    const modalHtml = `
        <div class="glass-card" style="width: 100%; max-width: 600px; padding: 32px; position: relative; background: #15151a;">
            <button class="close-btn" onclick="closeAdminModal()" style="position: absolute; top: 24px; right: 24px; background: transparent; border: none; color: var(--text2); font-size: 1.2rem; cursor: pointer;">✕</button>
            <h3 style="margin-bottom: 24px; font-size: 1.4rem;">ตอบกลับความคิดเห็น</h3>
            <div style="padding:16px;background:rgba(255,255,255,0.05);border-radius:8px;margin-bottom:20px;">
                <strong style="color:var(--text2);font-size:0.85rem">ความคิดเห็นต้นทาง:</strong>
                <p style="margin-top:8px;">"${c.text}"</p>
            </div>
            <div style="margin-bottom: 20px;">
                <label style="display:block;margin-bottom:8px;color:var(--text2);font-size:0.9rem;">ข้อความตอบกลับในนามสภานักเรียน</label>
                <textarea id="c-reply" placeholder="ขอบคุณสำหรับความคิดเห็น..." style="width:100%;padding:12px 16px;background:rgba(0,0,0,0.2);border:1px solid rgba(255,255,255,0.08);border-radius:8px;color:var(--text);min-height:100px;">${c.reply || ''}</textarea>
            </div>
            <div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 32px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,0.08);">
                <button class="btn btn-outline" onclick="closeAdminModal()">ยกเลิก</button>
                <button class="btn btn-primary" onclick="saveAdminReply()">ตอบกลับ</button>
            </div>
        </div>
    `;
    showAdminModal(modalHtml);
}

function saveAdminReply() {
    const replyText = document.getElementById('c-reply').value.trim();
    if (!replyText) return showToast('กรุณาพิมพ์ข้อความตอบกลับ');
    
    const c = data.comments.find(x => String(x.id) === String(adminState.editingId));
    if (c) {
        c.reply = replyText;
        setData(data); closeAdminModal(); document.getElementById('app').innerHTML = renderAdmin(); showToast('ตอบกลับสำเร็จ');
    }
}

function renderAdminSettings() {
    return `
        <div class="admin-toolbar" style="margin-bottom:24px;">
            <div style="color: var(--text2)">ตั้งค่าการแสดงผลส่วนกลาง</div>
        </div>
        <div class="glass-card" style="max-width:600px">
            <h3 style="margin-bottom:20px">ช่องทางการติดต่อส่วนกลางของสภา</h3>
            <p style="color:var(--text2);font-size:.85rem;margin-bottom:20px">ลิงก์เหล่านี้จะแสดงที่หน้าแรกบริเวณส่วนแนะนำ (Hero) และสามารถนำไปแสดงในส่วนอื่น ๆ ได้</p>
            
            <div id="global-socials-list" style="margin-bottom:20px;display:flex;flex-direction:column;gap:12px">
                ${(data.settings?.councilSocials || []).map((s, i) => `
                    <div style="display:flex;gap:12px">
                        <select class="s-plat" data-index="${i}" style="width:140px; padding: 8px 12px; background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; color: var(--text);">
                            ${Object.keys(PLATFORMS).map(k => `<option value="${k}" ${s.platform===k?'selected':''}>${PLATFORMS[k].name}</option>`).join('')}
                        </select>
                        <input type="text" class="s-url" data-index="${i}" value="${s.url}" placeholder="URL (เช่น https://facebook.com/...)" style="flex:1; padding: 8px 12px; background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; color: var(--text);">
                        <button class="btn btn-danger btn-small" onclick="removeGlobalSocial(${i})" style="padding: 10px;">ลบ</button>
                    </div>
                `).join('')}
            </div>
            
            <button class="btn btn-outline btn-small" onclick="addGlobalSocial()" style="margin-bottom:24px">+ เพิ่มช่องทาง</button>
            
            <div style="border-top:1px solid rgba(255,255,255,0.08);padding-top:20px;display:flex;justify-content:flex-end">
                <button class="btn btn-primary" onclick="saveGlobalSettings()">บันทึกการตั้งค่า</button>
            </div>
        </div>
    `;
}

function addGlobalSocial() {
    if(!data.settings) data.settings = { councilSocials: [] };
    if(!data.settings.councilSocials) data.settings.councilSocials = [];
    data.settings.councilSocials.push({platform:'facebook', url:''});
    document.getElementById('app').innerHTML = renderAdmin();
}

function removeGlobalSocial(index) {
    if(data.settings && data.settings.councilSocials) {
        data.settings.councilSocials.splice(index, 1);
        document.getElementById('app').innerHTML = renderAdmin();
    }
}

function saveGlobalSettings() {
    if(!data.settings) data.settings = { councilSocials: [] };
    const socials = [];
    document.querySelectorAll('.s-plat').forEach((select, i) => {
        const urlInput = document.querySelector(`.s-url[data-index="${i}"]`);
        if(urlInput && urlInput.value.trim()) {
            socials.push({ platform: select.value, url: urlInput.value.trim() });
        }
    });
    data.settings.councilSocials = socials;
    setData(data);
    showToast('บันทึกการตั้งค่าสำเร็จ');
}

function deleteItem(type, id) {
    const titleMap = {
        members: 'ลบสมาชิกสภา',
        policies: 'ลบนโยบาย',
        comments: 'ลบความคิดเห็น'
    };
    const title = titleMap[type] || 'ยืนยันการลบ';
    
    showAdminModal(`
        <div class="glass-card" style="width: 100%; max-width: 400px; padding: 32px; text-align: center; background: #15151a; border: 1px solid rgba(255, 107, 157, 0.2); position: relative; border-radius: 16px;">
            <div style="font-size: 3rem; margin-bottom: 16px; color: var(--pink);">⚠️</div>
            <h3 style="margin-bottom: 12px; font-size: 1.3rem; color: var(--pink); font-weight: 600;">${title}</h3>
            <p style="color: var(--text2); font-size: 0.95rem; line-height: 1.6; margin-bottom: 24px;">คุณแน่ใจหรือไม่ว่าต้องการลบรายการนี้?<br>การกระทำนี้ไม่สามารถย้อนกลับได้</p>
            <div style="display: flex; gap: 12px; justify-content: center;">
                <button class="btn" onclick="closeAdminModal()" style="background: rgba(255,255,255,0.05); color: var(--text); border: 1px solid rgba(255,255,255,0.08); padding: 10px 20px; font-weight: 500; border-radius: 8px; cursor: pointer;">ยกเลิก</button>
                <button class="btn" onclick="executeDeleteItem('${type}', '${id}')" style="background: var(--pink); color: #fff; padding: 10px 20px; font-weight: 500; border: none; box-shadow: 0 4px 12px rgba(255,107,157,0.3); border-radius: 8px; cursor: pointer;">ยืนยันลบ</button>
            </div>
        </div>
    `);
}

function executeDeleteItem(type, id) {
    data[type] = data[type].filter(x => String(x.id) !== String(id));
    setData(data);
    closeAdminModal();
    document.getElementById('app').innerHTML = renderAdmin();
    showToast('ลบรายการสำเร็จ');
}

function showAdminModal(html) {
    const el = document.getElementById('admin-modal-overlay');
    if(el) {
        el.innerHTML = html;
        el.style.display = 'flex';
        // Trigger reflow for transition
        void el.offsetWidth;
        el.style.opacity = '1';
    }
}

function closeAdminModal() {
    const el = document.getElementById('admin-modal-overlay');
    if(el) {
        el.style.opacity = '0';
        setTimeout(() => el.style.display = 'none', 300);
    }
}
