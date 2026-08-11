const dataset = [
  {
    id: 1,
    programTitle: "Qaidah Nuraniyah",
    badgeText: "Qaidah Nuraniyah",
    status: "Lulus",
    hasRapor: true,
    tanggalLulus: "15 Januari 2025",
    totalScore: 95.0,
    predikat: "Mumtaz (Sangat Baik)",
    evaluasi: [
      { komponen: "Makhorijul Huruf & Sifat", bobot: "30%", nilai: 96, predikat: "Mumtaz" },
      { komponen: "Kelancaran & Fashohah", bobot: "30%", nilai: 94, predikat: "Mumtaz" },
      { komponen: "Hukum Tajwid Dasar", bobot: "20%", nilai: 95, predikat: "Mumtaz" },
      { komponen: "Ujian Hafalan & Setoran", bobot: "20%", nilai: 95, predikat: "Mumtaz" }
    ],
    catatan: "MasyaAllah, bacaan sangat fasih dan tajwid tepat sesuai kaidah Qaidah Nuraniyah."
  },
  {
    id: 2,
    programTitle: "Mim Nun Sakin - Angkatan 3 - 2025",
    badgeText: "Hukum Mim & Nun Sakinah",
    status: "Lulus",
    hasRapor: true,
    tanggalLulus: "28 Februari 2025",
    totalScore: 92.5,
    predikat: "Mumtaz",
    evaluasi: [
      { komponen: "Hukum Nun Sakinah & Tanwin", bobot: "35%", nilai: 93, predikat: "Mumtaz" },
      { komponen: "Hukum Mim Sakinah", bobot: "35%", nilai: 92, predikat: "Mumtaz" },
      { komponen: "Praktek Tilawah Q.S Al-Baqarah", bobot: "30%", nilai: 92, predikat: "Mumtaz" }
    ],
    catatan: "Sangat menguasai hukum Idgham, Ikhfa, Izhar, dan Iqlab. Pertahankan ketelitian bacaan."
  },
  {
    id: 3,
    programTitle: "Tajwid Dasar",
    badgeText: "Tajwid Dasar",
    status: "Lulus",
    hasRapor: false,
    tanggalLulus: "10 April 2025",
    totalScore: 90.0,
    predikat: "Jayyid Jiddan",
    evaluasi: [],
    catatan: "Telah memenuhi standar kelulusan program Tajwid Dasar."
  },
  {
    id: 4,
    programTitle: "Gharib & Musykilat - Angkatan 1",
    badgeText: "Gharib Musykilat",
    status: "Lulus",
    hasRapor: true,
    tanggalLulus: "20 Mei 2025",
    totalScore: 94.0,
    predikat: "Mumtaz",
    evaluasi: [
      { komponen: "Bacaan Saktah & Imalah", bobot: "30%", nilai: 95, predikat: "Mumtaz" },
      { komponen: "Bacaan Isymam & Naql", bobot: "30%", nilai: 93, predikat: "Mumtaz" },
      { komponen: "Ayat-Ayat Gharib Khusus", bobot: "40%", nilai: 94, predikat: "Mumtaz" }
    ],
    catatan: "Pemahaman tajam terhadap ayat-ayat gharib dalam Al-Qur'an Rasm Usmani."
  },
  {
    id: 5,
    programTitle: "Makharijul Huruf & Sifatul Huruf",
    badgeText: "Makharijul Huruf",
    status: "Lulus",
    hasRapor: true,
    tanggalLulus: "14 Juni 2025",
    totalScore: 96.0,
    predikat: "Mumtaz",
    evaluasi: [
      { komponen: "Makhraj Al-Halq & Al-Lisan", bobot: "40%", nilai: 97, predikat: "Mumtaz" },
      { komponen: "Sifat Lazimah & Aridhal", bobot: "30%", nilai: 95, predikat: "Mumtaz" },
      { komponen: "Ujian Setoran Juz 30", bobot: "30%", nilai: 96, predikat: "Mumtaz" }
    ],
    catatan: "Pengeluaran makhraj huruf sangat jelas dan membedakan sifat-sifat huruf secara presisi."
  },
  {
    id: 6,
    programTitle: "Matan Al-Jazariyah - Level 1",
    badgeText: "Matan Jazariyah",
    status: "Lulus",
    hasRapor: true,
    tanggalLulus: "05 Juli 2025",
    totalScore: 91.5,
    predikat: "Jayyid Jiddan",
    evaluasi: [
      { komponen: "Hafalan Bait 1 - 30", bobot: "50%", nilai: 91, predikat: "Jayyid Jiddan" },
      { komponen: "Syarah & Pemahaman Matan", bobot: "50%", nilai: 92, predikat: "Jayyid Jiddan" }
    ],
    catatan: "Lulus ujian hafalan bait Jazariyah dengan lancar."
  }
];

let currentPage = 1;
let entriesPerPage = 10;
let searchQuery = "";
let sortField = "id";
let sortDirection = "asc";
let filteredData = [...dataset];

document.addEventListener("DOMContentLoaded", () => {
  applyFilterAndSort();
});

function applyFilterAndSort() {
  filteredData = dataset.filter(item => {
    const q = searchQuery.toLowerCase();
    return item.programTitle.toLowerCase().includes(q) || item.badgeText.toLowerCase().includes(q);
  });

  filteredData.sort((a, b) => {
    let valA = a[sortField];
    let valB = b[sortField];
    if (typeof valA === 'string') valA = valA.toLowerCase();
    if (typeof valB === 'string') valB = valB.toLowerCase();

    if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
    if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(filteredData.length / entriesPerPage) || 1;
  if (currentPage > totalPages) currentPage = totalPages;

  renderTable();
  renderPagination(totalPages);
}

function renderTable() {
  const grid = document.getElementById("certificateGrid");
  grid.innerHTML = "";

  if (filteredData.length === 0) {
    grid.innerHTML = `
        <div class="col-span-full py-12 text-center muted text-sm bg-white/60 rounded-3xl border hairline">
          Tidak ada data program atau sertifikat yang ditemukan.
        </div>
      `;
    document.getElementById("showingEntriesText").innerText = "Menampilkan 0 dari 0 data";
    return;
  }

  const startIndex = (currentPage - 1) * entriesPerPage;
  const endIndex = Math.min(startIndex + entriesPerPage, filteredData.length);
  const paginatedItems = filteredData.slice(startIndex, endIndex);

  paginatedItems.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "panel rounded-3xl p-6 bg-white/90 flex flex-col justify-between h-full card-hover shadow-2xs hover:shadow-md transition-all duration-300";

    card.innerHTML = `
        <div class="flex-1 flex flex-col justify-between">
          <div>
            <!-- Card Badge Header -->
            <div class="flex items-center justify-between gap-3 mb-4">
              <div class="w-10 h-10 rounded-2xl bg-[#FAF4E8] border border-[#F3E5CD] flex items-center justify-center text-[#9C7A2E] shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 15c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7z"/><path d="M8.21 13.89 7 23l5-3 5 3-1.21-9.12"/></svg>
              </div>
              <span class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold bg-[#E8F3EB] text-[#358A52] border border-[#C5E3D0] shadow-2xs">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                ${item.status}
              </span>
            </div>

            <!-- Program Title -->
            <h3 class="font-display text-xl font-bold leading-tight text-[--cream] mb-2">${item.programTitle}</h3>
            
            <div class="inline-block bg-[#FAF8F5] border hairline text-[11px] font-semibold text-[#8C7B67] px-2.5 py-1 rounded-lg mb-4">
              ${item.badgeText}
            </div>

            <div class="hairline border-t mb-4"></div>

            <div class="text-xs space-y-2 text-[#7A7062]">
              <div class="flex justify-between items-center"><span class="muted font-medium">Santri</span> <span class="font-semibold text-[--cream]">Irma Damayanti</span></div>
              <div class="flex justify-between items-center"><span class="muted font-medium">Status Dokumen</span> <span class="font-semibold text-[#358A52]">Terverifikasi Selesai</span></div>
            </div>
          </div>
          <div class="hairline border-t my-4"></div>
        </div>

        <!-- Action Buttons aligned at bottom -->
        <div class="space-y-2 mt-auto">
          <button onclick="handleDownloadPDF(${item.id})" class="gold-btn w-full py-2.5 rounded-full text-xs font-bold shadow-xs">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Unduh Sertifikat PDF
          </button>
          ${item.hasRapor ? `
            <button onclick="openModalNilai(${item.id})" class="ghost-btn w-full py-2.5 rounded-full text-xs font-bold shadow-xs">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              Lihat Rapor Detail
            </button>
          ` : ''}
        </div>
      `;
    grid.appendChild(card);
  });

  document.getElementById("showingEntriesText").innerText =
    `Menampilkan ${startIndex + 1} sampai ${endIndex} dari ${filteredData.length} data`;
}

function renderPagination(totalPages) {
  const container = document.getElementById("paginationControls");
  container.innerHTML = "";

  const prevBtn = document.createElement("button");
  prevBtn.className = `px-3 py-1.5 rounded-full text-xs font-semibold border hairline transition ${currentPage === 1
    ? "muted bg-[--panel-2] cursor-not-allowed"
    : "tab-idle hover:text-[--gold-soft]"
    }`;
  prevBtn.innerText = "Previous";
  prevBtn.disabled = currentPage === 1;
  prevBtn.onclick = () => {
    if (currentPage > 1) {
      currentPage--;
      applyFilterAndSort();
    }
  };
  container.appendChild(prevBtn);

  for (let i = 1; i <= totalPages; i++) {
    const pageBtn = document.createElement("button");
    pageBtn.className = `px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${i === currentPage
      ? "tab-active font-bold"
      : "tab-idle hover:text-[--gold-soft]"
      }`;
    pageBtn.innerText = i;
    pageBtn.onclick = () => {
      currentPage = i;
      applyFilterAndSort();
    };
    container.appendChild(pageBtn);
  }

  const nextBtn = document.createElement("button");
  nextBtn.className = `px-3 py-1.5 rounded-full text-xs font-semibold border hairline transition ${currentPage === totalPages || totalPages === 0
    ? "muted bg-[--panel-2] cursor-not-allowed"
    : "tab-idle hover:text-[--gold-soft]"
    }`;
  nextBtn.innerText = "Next";
  nextBtn.disabled = currentPage === totalPages || totalPages === 0;
  nextBtn.onclick = () => {
    if (currentPage < totalPages) {
      currentPage++;
      applyFilterAndSort();
    }
  };
  container.appendChild(nextBtn);
}

function handleSearch() {
  searchQuery = document.getElementById("searchInput").value;
  currentPage = 1;
  applyFilterAndSort();
}

function changeEntriesPerPage() {
  entriesPerPage = parseInt(document.getElementById("entriesSelect").value, 10);
  currentPage = 1;
  applyFilterAndSort();
}

async function getLogoData() {
  const img = document.querySelector('img[src*="noora-logo.png"]');
  if (!img) {
    throw new Error('Elemen logo tidak ditemukan di DOM.');
  }

  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => {
      canvas.width = image.width;
      canvas.height = image.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(image, 0, 0);
      resolve({
        dataUrl: canvas.toDataURL('image/png'),
        ratio: image.height / image.width || 1
      });
    };
    image.onerror = () => reject(new Error('Gagal memuat logo dari DOM.'));
    image.src = img.src;
  });
}

function sortTable(field) {
  if (sortField === field) {
    sortDirection = sortDirection === "asc" ? "desc" : "asc";
  } else {
    sortField = field;
    sortDirection = "asc";
  }

  document.getElementById("sort-icon-id").innerText = "↑↓";
  document.getElementById("sort-icon-program").innerText = "↑↓";
  document.getElementById("sort-icon-status").innerText = "↑↓";

  const targetIcon = document.getElementById(`sort-icon-${field}`);
  if (targetIcon) {
    targetIcon.innerText = sortDirection === "asc" ? "↑" : "↓";
    targetIcon.classList.add("gold-text");
  }

  applyFilterAndSort();
}

// REAL PDF DOWNLOAD USING jsPDF DIRECTLY
async function handleDownloadPDF(id) {
  const item = dataset.find(x => x.id === id);
  if (!item) return;

  showToast("Mengunduh PDF", `Menyiapkan PDF Sertifikat ${item.programTitle}...`);

  const studentName = item.studentName || "Irma Damayanti";
  const studentId = item.studentId || "NRA-2025-0891";
  const statusText = item.status ? `LULUS (${item.status.toUpperCase()})` : "LULUS (MUMTAZ)";
  const filename = `Sertifikat_${item.programTitle.replace(/\s+/g, '_')}_Irma_Damayanti.pdf`;

  const PDF = window.jspdf?.jsPDF || window.jsPDF;
  if (typeof PDF !== "function") {
    showToast('Gagal', 'Library PDF tidak ditemukan.');
    return;
  }

  let logo = null;
  try {
    logo = await getLogoData();
  } catch (err) {
    console.warn('Logo tidak dapat dimuat, melanjutkan tanpa logo.', err);
  }

  const doc = new PDF({ orientation: 'landscape', unit: 'pt', format: 'letter' });
  const width = doc.internal.pageSize.getWidth();
  const height = doc.internal.pageSize.getHeight();

  doc.setFillColor(255, 253, 249);
  doc.rect(20, 20, width - 40, height - 40, 'F');
  doc.setDrawColor(184, 144, 58);
  doc.setLineWidth(3);
  doc.rect(20, 20, width - 40, height - 40);

  let titleY = 120;
  if (logo) {
    const logoWidth = 130;
    const logoHeight = Math.round(logoWidth * logo.ratio);
    const logoX = (width - logoWidth) / 2;
    doc.addImage(logo.dataUrl, 'PNG', logoX, 40, logoWidth, logoHeight);
    titleY = 40 + logoHeight + 20;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor('#9C7A2E');
  doc.text('NOORA QURAN', width / 2, titleY, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor('#786E5C');
  doc.text('Sertifikat Kelulusan Resmi', width / 2, titleY + 22, { align: 'center' });

  const recipientY = titleY + 60;
  doc.setFontSize(14);
  doc.setTextColor('#231F17');
  doc.text('Diberikan Kepada:', width / 2, recipientY, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(32);
  doc.text(studentName.toUpperCase(), width / 2, recipientY + 45, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.text(`ID Santri: ${studentId}`, width / 2, recipientY + 70, { align: 'center' });

  doc.setFontSize(13);
  doc.setTextColor('#231F17');
  doc.text('Telah menyelesaikan dan dinyatakan', width / 2, recipientY + 105, { align: 'center' });
  doc.setFont('helvetica', 'bold');
  doc.text(statusText, width / 2, recipientY + 130, { align: 'center' });

  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor('#9C7A2E');
  doc.text(item.programTitle.toUpperCase(), width / 2, recipientY + 170, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.setTextColor('#786E5C');
  doc.text(`Tanggal Kelulusan: ${item.tanggalLulus}`, width / 2, recipientY + 190, { align: 'center' });

  const signY = height - 120;
  doc.setDrawColor('#C9A24B');
  doc.setLineWidth(0.5);
  doc.line(120, signY, 260, signY);
  doc.line(width - 260, signY, width - 120, signY);

  doc.setFontSize(10);
  doc.setTextColor('#786E5C');
  doc.text('Head Academic', 190, signY + 18, { align: 'center' });
  doc.setFont('times', 'italic');
  doc.text('Ust. Ahmad Mubarak, Lc.', 190, signY + 34, { align: 'center' });
  doc.setFont('helvetica', 'bold');
  doc.text('Ust. Ahmad Mubarak, Lc.', 190, signY + 52, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.text('Pengajar Program', width - 190, signY + 18, { align: 'center' });
  doc.setFont('times', 'italic');
  doc.text('Ustadzah Fatimah, S.Pd.I', width - 190, signY + 34, { align: 'center' });
  doc.setFont('helvetica', 'bold');
  doc.text('Ustadzah Fatimah, S.Pd.I', width - 190, signY + 52, { align: 'center' });

  doc.save(filename);
  showToast('Berhasil', `Sertifikat PDF ${item.programTitle} telah diunduh.`);
}

function openModalNilai(id) {
  const item = dataset.find(x => x.id === id);
  if (!item) return;

  document.getElementById("modalNilaiProgramTitle").innerText = `Rapor - ${item.programTitle}`;
  document.getElementById("modalNilaiBadge").innerText = item.badgeText;
  document.getElementById("modalNilaiTanggal").innerText = item.tanggalLulus;
  document.getElementById("modalNilaiTotalScore").innerText = item.totalScore.toFixed(1);
  document.getElementById("modalNilaiPredikat").innerText = item.predikat;
  document.getElementById("modalNilaiCatatan").innerText = `"${item.catatan}"`;

  const tbody = document.getElementById("modalNilaiTableBody");
  tbody.innerHTML = "";

  item.evaluasi.forEach(ev => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
        <td class="py-2.5 px-3 font-medium text-[--cream] border-r hairline">${ev.komponen}</td>
        <td class="py-2.5 px-3 text-center muted border-r hairline">${ev.bobot}</td>
        <td class="py-2.5 px-3 text-center font-bold text-[--cream] border-r hairline">${ev.nilai}</td>
        <td class="py-2.5 px-3 text-center font-medium text-[#3F9A60]">${ev.predikat}</td>
      `;
    tbody.appendChild(tr);
  });

  document.getElementById("modalNilai").classList.remove("hidden");
}

function closeModalNilai() {
  document.getElementById("modalNilai").classList.add("hidden");
}

function printRapor() {
  window.print();
}

function showToast(title, message) {
  const toast = document.getElementById("toastNotification");
  document.getElementById("toastTitle").innerText = title;
  document.getElementById("toastMessage").innerText = message;

  toast.classList.remove("opacity-0", "translate-y-8", "pointer-events-none");
  toast.classList.add("opacity-100", "translate-y-0");

  setTimeout(() => {
    toast.classList.remove("opacity-100", "translate-y-0");
    toast.classList.add("opacity-0", "translate-y-8", "pointer-events-none");
  }, 3500);
}

function toggleMobileNav() {
  document.getElementById('mobileNav').classList.toggle('hidden');
  document.getElementById('menuIconOpen').classList.toggle('hidden');
  document.getElementById('menuIconClose').classList.toggle('hidden');
}

document.addEventListener('click', function (e) {
  const toggle = document.getElementById('profileToggle');
  const menu = document.getElementById('profileMenu');
  if (toggle && menu && !toggle.contains(e.target) && !menu.contains(e.target)) {
    menu.classList.add('hidden');
  }
});