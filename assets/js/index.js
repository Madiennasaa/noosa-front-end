function toggleMobileNav(){
      document.getElementById('mobileNav').classList.toggle('hidden');
      document.getElementById('menuIconOpen').classList.toggle('hidden');
      document.getElementById('menuIconClose').classList.toggle('hidden');
    }
    document.addEventListener('click', function(e){
      var toggle = document.getElementById('profileToggle');
      var menu = document.getElementById('profileMenu');
      if (!toggle.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.add('hidden');
      }
    });
  

  /* ============ DATA ============ */
  const programsData = {
    mudud: {
      label: 'Mudud — Angkatan 3, 2026',
      classes: {
        teori: [
          { id:'mt1', title:'Pekan 1 - Pengantar Hukum Mim dan Nun Sakinah',
            pr:[{name:'PR Pekan 1 - Mim dan Nun Sakinah', date:'2026-01-10', status:'Selesai'}],
            ujian:[{name:'Kuis Pekan 1 - Mim dan Nun Sakinah', date:'2026-01-12', status:'Belum Dikerjakan'}] },
          { id:'mt2', title:'Pekan 2 - Mim Sakinah (Ikhfa dan Idgham)',
            pr:[{name:'PR Pekan 2 - Ikhfa dan Idgham', date:'2026-01-17', status:'Selesai'}],
            ujian:[{name:'Kuis Pekan 2 - Ikhfa dan Idgham', date:'2026-01-19', status:'Belum Dikerjakan'}] },
          { id:'mt3', title:'Pekan 3 - Mim Sakinah (Idzhar)',
            pr:[{name:'PR Pekan 3 - Idzhar Syafawi', date:'2026-01-24', status:'Belum Dikerjakan'}],
            ujian:[] },
          { id:'mt4', title:'Ujian Tengah Program (UTP)',
            pr:[],
            ujian:[{name:'Ujian Tengah Program (UTP)', date:'2026-01-31', status:'Belum Dikerjakan'}] },
        ],
        praktik: [
          { id:'mp1', title:'Praktik Pekan 1 - Talaqqi Bacaan',
            pr:[{name:'Setoran Talaqqi Pekan 1', date:'2026-01-11', status:'Selesai'}],
            ujian:[] },
          { id:'mp2', title:'Praktik Pekan 2 - Talaqqi Bacaan',
            pr:[{name:'Setoran Talaqqi Pekan 2', date:'2026-01-18', status:'Belum Dikerjakan'}],
            ujian:[] },
        ]
      }
    },
    quranic: {
      label: 'Quranic Arabic Level 1, 2026',
      classes: {
        teori: [
          { id:'qt1', title:'Pekan 1 - Pengenalan Sharaf Dasar',
            pr:[{name:'Latihan Sharaf Dasar', date:'2026-02-05', status:'Selesai'}],
            ujian:[{name:'Kuis Sharaf Dasar', date:'2026-02-07', status:'Belum Dikerjakan'}] },
          { id:'qt2', title:"Pekan 2 - Nahwu Dasar (Isim dan Fi'il)",
            pr:[{name:'Latihan Nahwu Dasar', date:'2026-02-12', status:'Belum Dikerjakan'}],
            ujian:[] },
        ],
        praktik: [
          { id:'qp1', title:'Praktik Pekan 1 - Percakapan Dasar',
            pr:[{name:'Rekaman Percakapan Pekan 1', date:'2026-02-06', status:'Selesai'}],
            ujian:[] },
        ]
      }
    }
  };

  const statusDetail = {
    mudud: {
      title:'Mudud — Angkatan 3, 2026',
      status:'Diterima', statusClass:'status-done',
      program:'Mudud — Angkatan 3, 2026',
      gelombang:'Angkatan 3',
      jadwal:'12 Januari 2026 - 31 Januari 2026',
      kuota:'137 Peserta',
      placement:'-',
      kelasTeori:'Teori (Senin, 11:00 WIB)',
      kelompok:'-',
      kelasPraktik:'B08 (Rabu, 12:30 WIB)',
      bannerType:'success',
      banner:"✔ Selamat! Anda telah berhasil lolos seleksi! Sekarang, saatnya melangkah ke tahap berikutnya. Pastikan Anda mengikuti kelas teori dan kelas praktik sesuai jadwal di atas. Jangan lewatkan kesempatan untuk belajar dan berkembang!",
      materiProgramKey:'mudud'
    },
    tafkhim: {
      title:'Tafkhim & Tarqiq — Angkatan 3, 2025',
      status:'Pemilihan Kelas Praktik', statusClass:'status-pending',
      program:'Tafkhim & Tarqiq — Angkatan 3, 2025',
      gelombang:'Angkatan 3',
      jadwal:'05 Februari 2025 - 26 Februari 2025',
      kuota:'98 Peserta',
      placement:'-',
      kelasTeori:'Menunggu penempatan',
      kelompok:'-',
      kelasPraktik:'Belum dipilih',
      bannerType:'pending',
      banner:"📋 Anda telah berhasil mendaftar. Silakan pilih kelas praktik sesuai jadwal yang tersedia agar dapat segera mengikuti tahapan selanjutnya.",
      materiProgramKey:null
    },
    tahsin: {
      title:"Tahsin Al-Qur'an — Angkatan 2, 2026",
      status:'Diterima', statusClass:'status-done',
      program:"Tahsin Al-Qur'an — Angkatan 2, 2026",
      gelombang:'Angkatan 2',
      jadwal:'02 Maret 2026 - 23 Maret 2026',
      kuota:'150 Peserta',
      placement:'-',
      kelasTeori:'Teori (Selasa, 10:00 WIB)',
      kelompok:'-',
      kelasPraktik:'B03 (Kamis, 09:00 WIB)',
      bannerType:'success',
      banner:"✔ Selamat! Anda telah berhasil lolos seleksi! Sekarang, saatnya melangkah ke tahap berikutnya. Pastikan Anda mengikuti kelas teori dan kelas praktik sesuai jadwal di atas.",
      materiProgramKey:null
    },
    quranicArabic: {
      title:'Quranic Arabic Level 1, 2026',
      status:'Diterima', statusClass:'status-done',
      program:'Quranic Arabic Level 1, 2026',
      gelombang:'Angkatan 3',
      jadwal:'05 Februari 2026 - 26 Februari 2026',
      kuota:'200 Peserta',
      placement:'-',
      kelasTeori:'Teori (Kamis, 13:00 WIB)',
      kelompok:'-',
      kelasPraktik:'B05 (Selasa, 10:00 WIB)',
      bannerType:'success',
      banner:"✔ Selamat! Anda telah berhasil lolos seleksi! Sekarang, saatnya melangkah ke tahap berikutnya. Pastikan Anda mengikuti kelas teori dan kelas praktik sesuai jadwal di atas.",
      materiProgramKey:'quranic'
    },
    mimnun: {
      title:'Mim Nun Sakin — Angkatan 3, 2025',
      status:'Lulus', statusClass:'status-done',
      program:'Mim Nun Sakin — Angkatan 3, 2025',
      gelombang:'Angkatan 3',
      jadwal:'03 Maret 2025 - 24 Maret 2025',
      kuota:'137 Peserta',
      placement:'-',
      kelasTeori:'Selesai',
      kelompok:'-',
      kelasPraktik:'Selesai',
      bannerType:'success',
      banner:"🎉 Selamat! Anda telah menyelesaikan program ini dengan hasil kelulusan. Sertifikat dapat dilihat pada menu Sertifikat Ku.",
      materiProgramKey:null
    },
    qaidah: {
      title:'Qaidah Nuraniyah',
      status:'Lulus', statusClass:'status-done',
      program:'Qaidah Nuraniyah',
      gelombang:'Angkatan 4',
      jadwal:'10 April 2025 - 30 April 2025',
      kuota:'100 Peserta',
      placement:'-',
      kelasTeori:'Selesai',
      kelompok:'-',
      kelasPraktik:'Kelas Praktik 1: Selasa, 12:30 WIB · Kelas Praktik 2: B13 (Senin, 08:00 WIB)',
      bannerType:'success',
      banner:"🎉 Selamat! Anda telah menyelesaikan program ini dengan hasil kelulusan. Sertifikat dapat dilihat pada menu Sertifikat Ku.",
      materiProgramKey:null
    }
  };

  const programkuList = [
    { key:'tahsin', title:"Tahsin Al-Qur'an — Angkatan 2, 2026", subtitle:"Tahsin Al-Qur'an", status:'Diterima', statusClass:'status-done', angkatan:'Angkatan 2', kuota:'150 Peserta' },
    { key:'tafkhim', title:'Tafkhim & Tarqiq — Angkatan 3, 2025', subtitle:'Tafkhim & Tarqiq', status:'Pemilihan Kelas Praktik', statusClass:'status-pending', angkatan:'Angkatan 3', kuota:'137 Peserta' },
    { key:'quranicArabic', title:'Quranic Arabic Level 1, 2026', subtitle:'Quranic Arabic Level 1', status:'Diterima', statusClass:'status-done', angkatan:'Angkatan 3', kuota:'200 Peserta' },
    { key:'mudud', title:'Mudud — Angkatan 3, 2026', subtitle:'Mudud', status:'Diterima', statusClass:'status-done', angkatan:'Angkatan 3', kuota:'121 Peserta' },
    { key:'mimnun', title:'Mim Nun Sakin — Angkatan 3, 2025', subtitle:'Hukum Mim & Nun Sakinah', status:'Lulus', statusClass:'status-done', angkatan:'Angkatan 3', kuota:'137 Peserta' },
    { key:'qaidah', title:'Qaidah Nuraniyah', subtitle:'Qaidah Nuraniyah', status:'Lulus', statusClass:'status-done', angkatan:'Angkatan 4', kuota:'100 Peserta',
      note:'Wajib mengikuti kedua kelas praktik sesuai jadwal berikut:',
      extraLines:['Kelas Praktik 1: Selasa, 12:30 WIB', 'Kelas Praktik 2: B13 (Senin, 08:00 WIB)'] },
  ];

  const programInfo = {
    tajwidAdvance: {
      title:'Tajwid Advance (testing nih)',
      period:'08 Agustus 2026, 10:25 — 31 Agustus 2026, 10:25',
      description:'Pendalaman kaidah tajwid tingkat lanjut untuk penyempurnaan bacaan. Program ini membahas hukum-hukum bacaan lanjutan seperti mad far\'i, qalqalah, gharib, serta koreksi makhraj dan sifat huruf secara lebih mendalam, dengan pendampingan langsung dari pengajar melalui sesi talaqqi berkala.'
    }
  };

  /* ============ STATE ============ */
  let activeProgram = 'mudud';
  let activeClass = 'teori';
  let activeType = 'pr';
  let activeMateriId = null;

  /* ============ PROGRAM / CLASS / TYPE SWITCHING ============ */
  function switchProgram(key){
    activeProgram = key;
    materiPage = 0;
    document.querySelectorAll('.prog-tab').forEach(btn=>{
      const isActive = btn.dataset.program === key;
      btn.classList.toggle('tab-active', isActive);
      btn.classList.toggle('tab-idle', !isActive);
    });
    document.getElementById('activeProgramLabel').textContent = 'Program Aktif — ' + programsData[key].label;
    activeClass = 'teori';
    document.getElementById('classtab-teori').classList.add('tab-active');
    document.getElementById('classtab-teori').classList.remove('muted');
    document.getElementById('classtab-praktik').classList.remove('tab-active');
    document.getElementById('classtab-praktik').classList.add('muted');
    renderMateriList();
  }

  function switchClass(key){
    activeClass = key;
    materiPage = 0;
    document.getElementById('classtab-teori').classList.toggle('tab-active', key==='teori');
    document.getElementById('classtab-teori').classList.toggle('muted', key!=='teori');
    document.getElementById('classtab-praktik').classList.toggle('tab-active', key==='praktik');
    document.getElementById('classtab-praktik').classList.toggle('muted', key!=='praktik');
    renderMateriList();
  }

  function switchType(type){
    activeType = type;
    const prBtn = document.getElementById('typetab-pr');
    const ujianBtn = document.getElementById('typetab-ujian');
    prBtn.classList.toggle('gold-btn', type==='pr');
    prBtn.classList.toggle('ghost-btn', type!=='pr');
    ujianBtn.classList.toggle('gold-btn', type==='ujian');
    ujianBtn.classList.toggle('ghost-btn', type!=='ujian');
    document.getElementById('assignmentTitle').textContent = type==='pr' ? 'Daftar PR' : 'Daftar Ujian';
    renderAssignment();
  }

  /* ============ MATERI COMPLETION HELPER ============ */
  function isMateriCompleted(item){
    const all = [...(item.pr||[]), ...(item.ujian||[])];
    if(all.length === 0) return false;
    return all.every(a => a.status === 'Selesai');
  }

  /* ============ MATERI LIST (dashboard utama — sembunyikan yang sudah selesai) ============ */
  let materiPage = 0;
  const materiPerPage = 4;

  function changeMateriPage(dir){
    const fullList = programsData[activeProgram].classes[activeClass];
    const list = fullList.filter(item => !isMateriCompleted(item));
    const maxPage = Math.max(0, Math.ceil(list.length / materiPerPage) - 1);
    materiPage = Math.min(maxPage, Math.max(0, materiPage + dir));
    renderMateriList();
  }

  function renderMateriList(){
    const fullList = programsData[activeProgram].classes[activeClass];
    const list = fullList.filter(item => !isMateriCompleted(item));
    const totalPages = Math.max(1, Math.ceil(list.length / materiPerPage));
    if(materiPage >= totalPages) materiPage = totalPages - 1;

    document.getElementById('materiPageIndicator').textContent = `${materiPage + 1} / ${totalPages}`;
    document.getElementById('materiPrevBtn').disabled = (materiPage === 0);
    document.getElementById('materiNextBtn').disabled = (materiPage >= totalPages - 1);

    const start = materiPage * materiPerPage;
    const pagedItems = list.slice(start, start + materiPerPage);

    const container = document.getElementById('materiList');
    container.innerHTML = '';
    pagedItems.forEach((item, idx)=>{
      const globalIdx = start + idx;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'materi-card-h';
      btn.innerHTML = `
        <div class="flex items-center justify-between mb-0.5">
          <span class="text-[9px] font-extrabold tracking-wider uppercase gold-text">Modul ${globalIdx+1}</span>
        </div>
        <p class="text-xs font-bold text-[--cream] truncate leading-tight">${item.title}</p>
      `;
      btn.onclick = ()=> selectMateri(item.id);
      container.appendChild(btn);
    });
    if(pagedItems.length && (!activeMateriId || !pagedItems.some(m => m.id === activeMateriId))){
      selectMateri(pagedItems[0].id);
    } else if(!pagedItems.length) {
      activeMateriId = null;
      document.getElementById('assignmentSubtitle').textContent = fullList.length
        ? 'Semua materi pada kelas ini sudah selesai. Lihat riwayatnya di Detail Program.'
        : 'Tidak ada materi pada kelas ini.';
      document.getElementById('assignmentContent').innerHTML = '';
    }
  }

  function selectMateri(id){
    activeMateriId = id;
    const materi = getMateriById(id);
    document.querySelectorAll('#materiList .materi-card-h').forEach(btn=>{
      btn.classList.toggle('materi-active', btn.querySelector('p')?.textContent === materi?.title);
    });
    document.getElementById('assignmentSubtitle').textContent = materi ? materi.title : '\u00A0';
    renderAssignment();
  }

  function getMateriById(id){
    const list = programsData[activeProgram].classes[activeClass];
    return list.find(m => m.id === id);
  }

  /* ============ ASSIGNMENT (PR / UJIAN) LIST ============ */
  function renderAssignment(){
    const container = document.getElementById('assignmentContent');
    const materi = getMateriById(activeMateriId);
    if(!materi){ container.innerHTML=''; return; }

    let items = materi[activeType] || [];

    const q = (document.getElementById('assignmentSearch').value || '').toLowerCase().trim();
    const d = document.getElementById('assignmentDate').value;
    if(q){ items = items.filter(it => it.name.toLowerCase().includes(q)); }
    if(d){ items = items.filter(it => it.date === d); }

    if(!items.length){
      container.innerHTML = `<div class="text-center py-10">
          <p class="text-sm muted">Belum ada ${activeType==='pr' ? 'PR' : 'ujian'} pada materi ini.</p>
        </div>`;
      return;
    }

    container.innerHTML = items.map(it => {
      const isDone = it.status === 'Selesai';
      return `
        <div class="assign-card-modern transition">
          <div>
            <p class="text-sm font-bold text-[--cream] mb-1">${it.name}</p>
            <div class="flex items-center gap-1.5 text-xs muted font-medium">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--gold-soft)" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              <span>${formatDate(it.date)}</span>
            </div>
          </div>
          <div class="flex items-center gap-2.5">
            <span class="status-pill ${isDone ? 'status-done' : 'status-pending'}">${it.status}</span>
            ${isDone 
              ? `<button onclick="window.location.href='./pages/progress-report.html?title=' + encodeURIComponent('${it.name}') + '&mode=view'" class="ghost-btn hover:border-[--gold-dim] hover:text-[--gold-soft] px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-2xs inline-flex items-center gap-1.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                  Lihat Nilai
                </button>` 
              : `<button onclick="window.location.href='./pages/progress-report.html?title=' + encodeURIComponent('${it.name}')" class="gold-btn px-4 py-1.5 rounded-full text-xs font-bold shadow-xs inline-flex items-center gap-1.5">
                  Kerjakan
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                </button>`}
          </div>
        </div>
      `;
    }).join('');
  }

  function resetAssignmentFilters(){
    document.getElementById('assignmentSearch').value = '';
    document.getElementById('assignmentDate').value = '';
    renderAssignment();
  }

  function formatDate(iso){
    const d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString('id-ID', { day:'2-digit', month:'long', year:'numeric' });
  }

  /* ============ PROGRAM DETAIL (full page) ============ */
  let pdActiveType = 'pr';
  let pdActiveMateriId = null;
  let pdActiveProgramKey = null;
  let currentView = 'dashboard';
  let previousView = 'dashboard';

  function hideAllViews(){
    document.getElementById('dashboardView').classList.add('hidden');
    document.getElementById('programDetailView').classList.add('hidden');
  }

  function goToView(view){
    hideAllViews();
    document.getElementById('dashboardView').classList.remove('hidden');
    currentView = 'dashboard';
    window.scrollTo({top:0, behavior:'smooth'});
  }

  function openProgramDetail(key){
    const data = statusDetail[key];
    if(!data) return;

    document.getElementById('pd-title').textContent = data.title;
    document.getElementById('pd-program').textContent = data.program;
    document.getElementById('pd-gelombang').textContent = data.gelombang;
    document.getElementById('pd-jadwal').textContent = data.jadwal;
    document.getElementById('pd-kuota').textContent = data.kuota;
    document.getElementById('pd-placement').textContent = data.placement;
    document.getElementById('pd-kelas-teori').textContent = data.kelasTeori;
    document.getElementById('pd-kelompok').textContent = data.kelompok;
    document.getElementById('pd-kelas-praktik').textContent = data.kelasPraktik;

    [document.getElementById('pd-status-badge'), document.getElementById('pd-status-badge-2')].forEach(el=>{
      if(el){
        el.textContent = data.status;
        el.className = 'status-pill ' + data.statusClass;
      }
    });

    const bannerEl = document.getElementById('pd-banner');
    bannerEl.textContent = data.banner;
    if(data.bannerType === 'success'){
      bannerEl.style.background = 'rgba(80,180,120,0.14)';
      bannerEl.style.color = '#4C9A6E';
      bannerEl.style.borderColor = 'rgba(80,180,120,0.3)';
    } else {
      bannerEl.style.background = 'rgba(201,162,75,0.14)';
      bannerEl.style.color = '#9C7A2E';
      bannerEl.style.borderColor = 'rgba(201,162,75,0.3)';
    }

    // reset collapse state
    document.getElementById('pd-collapsible').classList.remove('hidden');
    document.getElementById('pd-collapse-icon').style.transform = 'rotate(0deg)';

    // materi section
    pdActiveProgramKey = data.materiProgramKey;
    document.getElementById('pd-materi-title').textContent = data.program;
    if(pdActiveProgramKey && programsData[pdActiveProgramKey]){
      document.getElementById('pd-materi-top-grid').classList.remove('hidden');
      document.getElementById('pd-materi-grid').classList.remove('hidden');
      document.getElementById('pd-materi-empty').classList.add('hidden');
      pdMateriPage = 0;
      pdActiveType = 'pr';
      document.getElementById('pd-typetab-pr').classList.add('gold-btn');
      document.getElementById('pd-typetab-pr').classList.remove('ghost-btn');
      document.getElementById('pd-typetab-ujian').classList.add('ghost-btn');
      document.getElementById('pd-typetab-ujian').classList.remove('gold-btn');
      document.getElementById('pdAssignmentTitle').textContent = 'Daftar PR';
      pdRenderMateriList();
    } else {
      document.getElementById('pd-materi-top-grid').classList.add('hidden');
      document.getElementById('pd-materi-grid').classList.add('hidden');
      document.getElementById('pd-materi-empty').classList.remove('hidden');
    }

    previousView = currentView;
    hideAllViews();
    document.getElementById('programDetailView').classList.remove('hidden');
    currentView = 'detail';
    window.scrollTo({top:0, behavior:'smooth'});
  }

  function closeProgramDetail(){
    goToView(previousView);
  }

  function toggleDetailCollapse(){
    const body = document.getElementById('pd-collapsible');
    const icon = document.getElementById('pd-collapse-icon');
    const collapsed = body.classList.toggle('hidden');
    icon.style.transform = collapsed ? 'rotate(180deg)' : 'rotate(0deg)';
  }

  let pdMateriPage = 0;
  const pdMateriPerPage = 4;

  function pdChangeMateriPage(dir){
    const list = programsData[pdActiveProgramKey].classes.teori.concat(programsData[pdActiveProgramKey].classes.praktik);
    const maxPage = Math.max(0, Math.ceil(list.length / pdMateriPerPage) - 1);
    pdMateriPage = Math.min(maxPage, Math.max(0, pdMateriPage + dir));
    pdRenderMateriList();
  }

  function pdRenderMateriList(){
    const list = programsData[pdActiveProgramKey].classes.teori.concat(programsData[pdActiveProgramKey].classes.praktik);
    const totalPages = Math.max(1, Math.ceil(list.length / pdMateriPerPage));
    if(pdMateriPage >= totalPages) pdMateriPage = totalPages - 1;

    document.getElementById('pdMateriPageIndicator').textContent = `${pdMateriPage + 1} / ${totalPages}`;
    document.getElementById('pdMateriPrevBtn').disabled = (pdMateriPage === 0);
    document.getElementById('pdMateriNextBtn').disabled = (pdMateriPage >= totalPages - 1);

    const start = pdMateriPage * pdMateriPerPage;
    const pagedItems = list.slice(start, start + pdMateriPerPage);

    const container = document.getElementById('pdMateriList');
    container.innerHTML = '';
    pagedItems.forEach((item, idx)=>{
      const globalIdx = start + idx;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'materi-card-h';
      btn.innerHTML = `
        <div class="flex items-center justify-between mb-0.5">
          <span class="text-[9px] font-extrabold tracking-wider uppercase gold-text">Modul ${globalIdx+1}</span>
        </div>
        <p class="text-xs font-bold text-[--cream] truncate leading-tight">${item.title}</p>
      `;
      btn.onclick = ()=> pdSelectMateri(item.id);
      container.appendChild(btn);
    });
    if(pagedItems.length && (!pdActiveMateriId || !pagedItems.some(m => m.id === pdActiveMateriId))){
      pdSelectMateri(pagedItems[0].id);
    }
  }

  function pdGetMateriById(id){
    const list = programsData[pdActiveProgramKey].classes.teori.concat(programsData[pdActiveProgramKey].classes.praktik);
    return list.find(m => m.id === id);
  }

  function pdSelectMateri(id){
    pdActiveMateriId = id;
    const materi = pdGetMateriById(id);
    document.querySelectorAll('#pdMateriList .materi-card-h').forEach(btn=>{
      btn.classList.toggle('materi-active', btn.querySelector('p')?.textContent === materi?.title);
    });
    document.getElementById('pdAssignmentSubtitle').textContent = materi ? materi.title : '\u00A0';
    pdRenderAssignment();
  }

  function pdSwitchType(type){
    pdActiveType = type;
    const prBtn = document.getElementById('pd-typetab-pr');
    const ujianBtn = document.getElementById('pd-typetab-ujian');
    prBtn.classList.toggle('gold-btn', type==='pr');
    prBtn.classList.toggle('ghost-btn', type!=='pr');
    ujianBtn.classList.toggle('gold-btn', type==='ujian');
    ujianBtn.classList.toggle('ghost-btn', type!=='ujian');
    document.getElementById('pdAssignmentTitle').textContent = type==='pr' ? 'Daftar PR' : 'Daftar Ujian';
    pdRenderAssignment();
  }

  function pdRenderAssignment(){
    const container = document.getElementById('pdAssignmentContent');
    const materi = pdGetMateriById(pdActiveMateriId);
    if(!materi){ container.innerHTML=''; return; }

    let items = materi[pdActiveType] || [];
    const q = (document.getElementById('pdAssignmentSearch').value || '').toLowerCase().trim();
    const d = document.getElementById('pdAssignmentDate').value;
    if(q){ items = items.filter(it => it.name.toLowerCase().includes(q)); }
    if(d){ items = items.filter(it => it.date === d); }

    if(!items.length){
      container.innerHTML = `<div class="text-center py-10">
          <p class="text-sm muted">Belum ada ${pdActiveType==='pr' ? 'PR' : 'ujian'} pada materi ini.</p>
        </div>`;
      return;
    }

    container.innerHTML = items.map(it => {
      const isDone = it.status === 'Selesai';
      return `
        <div class="assign-card-modern transition">
          <div>
            <p class="text-sm font-bold text-[--cream] mb-1">${it.name}</p>
            <div class="flex items-center gap-1.5 text-xs muted font-medium">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--gold-soft)" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              <span>${formatDate(it.date)}</span>
            </div>
          </div>
          <div class="flex items-center gap-2.5">
            <span class="status-pill ${isDone ? 'status-done' : 'status-pending'}">${it.status}</span>
            ${isDone 
              ? `<button onclick="window.location.href='./pages/progress-report.html?title=' + encodeURIComponent('${it.name}') + '&mode=view'" class="ghost-btn hover:border-[--gold-dim] hover:text-[--gold-soft] px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-2xs inline-flex items-center gap-1.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                  Lihat Nilai
                </button>` 
              : `<button onclick="window.location.href='./pages/progress-report.html?title=' + encodeURIComponent('${it.name}')" class="gold-btn px-4 py-1.5 rounded-full text-xs font-bold shadow-xs inline-flex items-center gap-1.5">
                  Kerjakan
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                </button>`}
          </div>
        </div>
      `;
    }).join('');
  }

  function pdResetFilters(){
    document.getElementById('pdAssignmentSearch').value = '';
    document.getElementById('pdAssignmentDate').value = '';
    pdRenderAssignment();
  }

  /* ============ MODAL: PROGRAM DETAIL (Lihat Selengkapnya) ============ */
  function openProgramModal(key){
    const data = programInfo[key];
    if(!data) return;
    document.getElementById('programModalTitle').textContent = data.title;
    document.getElementById('programModalPeriod').textContent = data.period;
    document.getElementById('programModalBody').textContent = data.description;
    document.getElementById('programModalBackdrop').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
  function closeProgramModal(){
    document.getElementById('programModalBackdrop').classList.add('hidden');
    document.body.style.overflow = '';
  }

  /* ============ INIT ============ */
  document.addEventListener('DOMContentLoaded', function(){
    renderMateriList();
  });