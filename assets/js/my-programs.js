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

  let currentProgramFilter = 'all';

  function filterProgramku(filterType) {
    currentProgramFilter = filterType;
    ['all', 'active', 'completed'].forEach(f => {
      const btn = document.getElementById(`filter-${f}`);
      if (btn) {
        if (f === filterType) {
          btn.className = "px-4 py-1.5 rounded-full text-xs font-bold transition bg-[--gold-soft] text-white shadow-2xs";
        } else {
          btn.className = "px-4 py-1.5 rounded-full text-xs font-semibold muted hover:text-[--gold-soft] transition";
        }
      }
    });
    renderProgramkuGrid();
  }

  function renderProgramkuGrid(){
    const container = document.getElementById('programkuGrid');
    
    let filteredList = programkuList;
    if (currentProgramFilter === 'active') {
      filteredList = programkuList.filter(p => p.status === 'Diterima' || p.status.includes('Pemilihan'));
    } else if (currentProgramFilter === 'completed') {
      filteredList = programkuList.filter(p => p.status === 'Lulus');
    }

    if (filteredList.length === 0) {
      container.innerHTML = `
        <div class="col-span-full py-12 text-center muted text-sm bg-white/60 rounded-3xl border hairline">
          Tidak ada program pada kategori ini.
        </div>
      `;
      return;
    }

    container.innerHTML = filteredList.map(p => {
      let badgeStyle = "bg-[#E8F3EB] text-[#358A52] border border-[#C5E3D0]";
      let icon = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>';

      if (p.status.includes('Pemilihan')) {
        badgeStyle = "bg-[#FDF4E8] text-[#9C7A2E] border border-[#F5E2C4]";
        icon = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
      }

      return `
        <div class="panel rounded-3xl p-6 card-hover flex flex-col justify-between h-full bg-white/90 shadow-2xs hover:shadow-md transition-all duration-300">
          <div class="flex-1 flex flex-col justify-between">
            <div>
              <!-- Card Top Header -->
              <div class="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-2xl bg-[#FAF4E8] border border-[#F3E5CD] flex items-center justify-center text-[#9C7A2E] shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
                  </div>
                  <div>
                    <h3 class="font-display text-xl font-bold leading-tight text-[--cream]">${p.title}</h3>
                    <p class="text-[11px] muted font-medium">${p.subtitle}</p>
                  </div>
                </div>
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold shrink-0 ${badgeStyle}">
                  ${icon}
                  <span>${p.status}</span>
                </span>
              </div>

              <div class="hairline border-t mb-4"></div>

              <!-- Metadata Grid -->
              <div class="text-xs space-y-2 py-1">
                <div class="flex justify-between items-center"><span class="muted font-medium">Angkatan Program</span> <span class="font-semibold text-[--cream]">${p.angkatan}</span></div>
                <div class="flex justify-between items-center"><span class="muted font-medium">Kapasitas Kuota</span> <span class="font-semibold text-[--cream]">${p.kuota}</span></div>
                ${p.note ? `
                  <div class="mt-3 p-3.5 rounded-2xl bg-[#FAF4E8] border border-[#F3E5CD] text-xs">
                    <p class="font-semibold text-[#8C6B24] mb-1.5 flex items-center gap-1.5">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                      ${p.note}
                    </p>
                    ${p.extraLines.map(l => `<p class="text-[11px] text-[#7A6020] pl-5">• ${l}</p>`).join('')}
                  </div>` : ''}
              </div>
            </div>
            <div class="hairline border-t my-4"></div>
          </div>
          <button onclick="openProgramDetail('${p.key}')" class="btn-detail mt-auto">Detail Status Program</button>
        </div>
      `;
    }).join('');
  }

  /* ============ PROGRAM DETAIL (full page inside my-programs.html) ============ */
  let pdActiveType = 'pr';
  let pdActiveMateriId = null;
  let pdActiveProgramKey = null;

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

    document.getElementById('pd-collapsible').classList.remove('hidden');
    document.getElementById('pd-collapse-icon').style.transform = 'rotate(0deg)';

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

    document.getElementById('programkuView').classList.add('hidden');
    document.getElementById('programDetailView').classList.remove('hidden');
    window.scrollTo({top:0, behavior:'smooth'});
  }

  function closeProgramDetail(){
    document.getElementById('programDetailView').classList.add('hidden');
    document.getElementById('programkuView').classList.remove('hidden');
    window.scrollTo({top:0, behavior:'smooth'});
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
            <span class="status-pill ${isDone ? 'status-done' : 'status-pending'}">${isDone ? 'Selesai' : it.status}</span>
            ${isDone 
              ? `<button onclick="window.location.href='./progress-report.html?title=' + encodeURIComponent('${it.name}') + '&mode=view'" class="ghost-btn hover:border-[--gold-dim] hover:text-[--gold-soft] px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-2xs inline-flex items-center gap-1.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                  Lihat Nilai
                </button>` 
              : `<button onclick="window.location.href='./progress-report.html?title=' + encodeURIComponent('${it.name}')" class="gold-btn px-4 py-1.5 rounded-full text-xs font-bold shadow-xs inline-flex items-center gap-1.5">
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

  function formatDate(iso){
    const d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString('id-ID', { day:'2-digit', month:'long', year:'numeric' });
  }

  /* ============ INIT ============ */
  document.addEventListener('DOMContentLoaded', function(){
    renderProgramkuGrid();
  });