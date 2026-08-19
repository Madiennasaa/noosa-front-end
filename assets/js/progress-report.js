const questionsData = [
    {
      id: 1,
      question: "1. Berikut adalah cara berhenti pada akhir kata di dalam Al Qur'an yang benar:",
      options: [
        { key: "A", text: "Sukun Mahd" },
        { key: "B", text: "Raum" },
        { key: "C", text: "Isymam" },
        { key: "D", text: "Semua benar" }
      ],
      correct: "D"
    },
    {
      id: 2,
      question: "2. Hukum bacaan Mad Thabi'i dibaca panjang sepanjang:",
      options: [
        { key: "A", text: "1 Harakat" },
        { key: "B", text: "2 Harakat" },
        { key: "C", text: "4 Harakat" },
        { key: "D", text: "6 Harakat" }
      ],
      correct: "B"
    },
    {
      id: 3,
      question: "3. Huruf-huruf Mad Thabi'i terdiri dari:",
      options: [
        { key: "A", text: "Alif, Wawu, Ya'" },
        { key: "B", text: "Hamzah, Ha', 'Ain" },
        { key: "C", text: "Ba', Mim, Nun" },
        { key: "D", text: "Lam, Ra', Kaf" }
      ],
      correct: "A"
    },
    {
      id: 4,
      question: "4. Manakah di bawah ini yang merupakan contoh Mad Jaiz Munfashil?",
      options: [
        { key: "A", text: "جَاءَ" },
        { key: "B", text: "إِنَّا أَعْطَيْنَاكَ" },
        { key: "C", text: "السَّمَاءِ" },
        { key: "D", text: "سُوءُ" }
      ],
      correct: "B"
    },
    {
      id: 5,
      question: "5. Pembagian Mad secara garis besar terbagi menjadi 2 kelompok utama, yaitu:",
      options: [
        { key: "A", text: "Mad Ashli dan Mad Far'i" },
        { key: "B", text: "Mad Wajib dan Mad Jaiz" },
        { key: "C", text: "Mad Lazim dan Mad 'Aridh" },
        { key: "D", text: "Mad Iwadh dan Mad Badal" }
      ],
      correct: "A"
    },
    {
      id: 6,
      question: "6. Apabila ada Mad Thabi'i bertemu dengan Hamzah dalam satu kata, maka hukum bacaannya adalah:",
      options: [
        { key: "A", text: "Mad Jaiz Munfashil" },
        { key: "B", text: "Mad Wajib Muttashil" },
        { key: "C", text: "Mad 'Aridh Lissukun" },
        { key: "D", text: "Mad Badal" }
      ],
      correct: "B"
    },
    {
      id: 7,
      question: "7. Cara membaca Mad 'Aridh Lissukun ketika waqaf (berhenti) boleh dibaca sepanjang:",
      options: [
        { key: "A", text: "Hanya 2 harakat saja" },
        { key: "B", text: "2, 4, atau 6 harakat" },
        { key: "C", text: "Hanya 6 harakat saja" },
        { key: "D", text: "3 harakat" }
      ],
      correct: "B"
    }
  ];

  let currentQuestionIndex = 0;
  let userAnswers = {
    1: "D", // Benar
    2: "B", // Benar
    3: "C", // Salah (seharusnya A)
    4: "B", // Benar
    5: "A", // Benar
    6: "A"  // Salah (seharusnya B)
    // Soal 7: Belum Dikerjakan
  };
  let timerInterval = null;
  let totalSeconds = 300;
  let isViewOnly = false;

  document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const title = params.get("title");
    const mode = params.get("mode");

    if (title) {
      document.getElementById("prTitleHeader").innerText = title;
      document.getElementById("prBreadcrumbTitle").innerText = `- ${title}`;
      document.getElementById("modalPRName").innerText = title;
      document.getElementById("modalNilaiPRTitle").innerText = `RAPOR DAN SERTIFIKAT - ${title}`;
    }

    if (mode === "view") {
      isViewOnly = true;
      // Hide instruction & quiz, show completion page directly
      document.getElementById("viewInstruction").classList.add("hidden");
      document.getElementById("viewQuiz").classList.add("hidden");
      document.getElementById("viewCompletion").classList.remove("hidden");
      renderCompletionPage();
    }
  });

  function renderCompletionPage() {
    const totalQ = questionsData.length;
    let correctCount = 0;
    questionsData.forEach(q => {
      if (userAnswers[q.id] === q.correct) correctCount++;
    });
    const score = totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 0;

    document.getElementById('resultTotalQ').textContent = totalQ;
    document.getElementById('resultCorrectQ').textContent = correctCount;
    document.getElementById('resultScore').textContent = score;

    const container = document.getElementById('resultQuestionsContainer');
    let html = '<div class="space-y-3">';
    questionsData.forEach((q, idx) => {
      const userAns = userAnswers[q.id];
      const isAnswered = !!userAns;
      const isCorrect = isAnswered && (userAns === q.correct);
      const isMulti = q.question.toLowerCase().includes('pilih 2') || q.question.toLowerCase().includes('pilih dua');
      const qType = isMulti ? 'Multi Jawaban' : 'Pilihan Ganda';
      const statusBadge = !isAnswered 
        ? '<span class="ml-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#F5EFE6] text-[#8C7B67] border border-[#E3D9CC]"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>Belum Dikerjakan</span>' 
        : '';

      let optionsHtml = '';
      q.options.forEach(opt => {
        const isThisCorrect = opt.key === q.correct;
        const isThisUser = opt.key === userAns;
        let bg = 'background:#FAF8F5;';
        let border = 'border:1px dashed #E3DECF;';
        let label = '';
        if (isThisCorrect && isThisUser) {
          bg = 'background:rgba(63,154,96,0.10);';
          border = 'border:1px solid rgba(63,154,96,0.4);';
          label = '<span class="ml-auto text-[10px] font-bold" style="color:#3F9A60;">✓ Benar</span>';
        } else if (isThisCorrect) {
          bg = 'background:rgba(63,154,96,0.08);';
          border = 'border:1px solid rgba(63,154,96,0.3);';
          label = '<span class="ml-auto text-[10px] font-semibold" style="color:#3F9A60;">Jawaban Benar</span>';
        } else if (isThisUser) {
          bg = 'background:rgba(192,75,75,0.06);';
          border = 'border:1px solid rgba(192,75,75,0.25);';
          label = '<span class="ml-auto text-[10px] font-semibold" style="color:#C04B4B;">Jawaban Anda</span>';
        }
        optionsHtml += `
          <div class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs" style="${bg}${border}">
            <span class="w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-bold shrink-0" style="background:${isThisCorrect ? '#3F9A60' : isThisUser ? '#C04B4B' : 'var(--hair)'};color:${isThisCorrect || isThisUser ? 'white' : 'var(--cream-dim)'};">${opt.key}</span>
            <span class="text-[--cream]">${opt.text}</span>
            ${label}
          </div>
        `;
      });

      const numBg = isCorrect 
        ? 'linear-gradient(135deg,#3F9A60,#50B478)' 
        : isAnswered 
          ? 'linear-gradient(135deg,#C97A4B,#B8903A)' 
          : 'linear-gradient(135deg,#8C7B67,#A89882)';

      html += `
        <div class="panel rounded-xl p-4 sm:p-5">
          <div class="flex items-start gap-4">
            <div class="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold text-white shadow-2xs" style="background:${numBg};">
              ${idx + 1}
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between gap-2 mb-1">
                <p class="text-sm font-semibold text-[--cream] leading-relaxed">${q.question}</p>
              </div>
              <div class="flex items-center gap-1 mb-3">
                <span class="text-[10px] muted">${qType}</span>
                ${statusBadge}
              </div>
              <div class="space-y-2">${optionsHtml}</div>
            </div>
          </div>
        </div>
      `;
    });
    html += '</div>';
    container.innerHTML = html;
  }

  function startPR() {
    if (isViewOnly) return;
    document.getElementById("viewInstruction").classList.add("hidden");
    document.getElementById("viewQuiz").classList.remove("hidden");
    
    renderCurrentQuestion();
    renderNumberPalette();
    startTimer();
  }

  function renderCurrentQuestion() {
    const q = questionsData[currentQuestionIndex];
    document.getElementById("questionNumberTitle").innerText = `Soal No. ${String(q.id).padStart(2, '0')}`;
    document.getElementById("questionText").innerText = q.question;

    const optionsContainer = document.getElementById("optionsContainer");
    optionsContainer.innerHTML = "";

    q.options.forEach(opt => {
      const isSelected = userAnswers[q.id] === opt.key;
      const div = document.createElement("div");
      div.className = `option-card rounded-xl p-4 cursor-pointer flex items-center gap-3 text-sm ${isSelected ? 'selected' : ''}`;
      div.onclick = () => selectOption(q.id, opt.key);

      div.innerHTML = `
        <div class="w-7 h-7 rounded-full border hairline flex items-center justify-center font-bold text-xs shrink-0 ${isSelected ? 'bg-[--gold-soft] text-white border-[--gold-soft]' : 'bg-[--panel-2] muted'}">
          ${opt.key}
        </div>
        <div class="text-[--cream]">${opt.text}</div>
      `;
      optionsContainer.appendChild(div);
    });

    const btnPrev = document.getElementById("btnPrevQuestion");
    const btnNext = document.getElementById("btnNextQuestion");
    const btnSubmit = document.getElementById("btnSubmitPR");

    btnPrev.disabled = currentQuestionIndex === 0;

    if (currentQuestionIndex === questionsData.length - 1) {
      btnNext.classList.add("hidden");
      btnSubmit.classList.remove("hidden");
    } else {
      btnNext.classList.remove("hidden");
      btnSubmit.classList.add("hidden");
    }
  }

  function selectOption(qId, key) {
    userAnswers[qId] = key;
    renderCurrentQuestion();
    renderNumberPalette();
  }

  function prevQuestion() {
    if (currentQuestionIndex > 0) {
      currentQuestionIndex--;
      renderCurrentQuestion();
      renderNumberPalette();
    }
  }

  function nextQuestion() {
    if (currentQuestionIndex < questionsData.length - 1) {
      currentQuestionIndex++;
      renderCurrentQuestion();
      renderNumberPalette();
    }
  }

  function jumpToQuestion(index) {
    currentQuestionIndex = index;
    renderCurrentQuestion();
    renderNumberPalette();
  }

  function renderNumberPalette() {
    const grid = document.getElementById("numberPaletteGrid");
    grid.innerHTML = "";

    questionsData.forEach((q, idx) => {
      const isCurrent = idx === currentQuestionIndex;
      const isAnswered = !!userAnswers[q.id];

      let btnClass = "bg-[#FAF8F5] border border-dashed border-[#D6CBB8] text-[#8C7B67] hover:border-[--gold-dim] hover:bg-[#FAF4E8]";
      if (isCurrent) {
        btnClass = "tab-active font-bold border-[--gold-dim] shadow-xs";
      } else if (isAnswered) {
        btnClass = "btn-green font-bold shadow-xs";
      }

      const btn = document.createElement("button");
      btn.className = `py-2 rounded-lg text-xs font-semibold text-center transition shadow-xs ${btnClass}`;
      btn.innerText = String(q.id).padStart(2, '0');
      btn.onclick = () => jumpToQuestion(idx);

      grid.appendChild(btn);
    });
  }

  function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      if (totalSeconds <= 0) {
        clearInterval(timerInterval);
        submitFinalAnswers();
        return;
      }
      totalSeconds--;
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      document.getElementById("quizTimer").innerText = 
        `${hours} jam : ${minutes} menit : ${String(seconds).padStart(2, '0')} detik`;
    }, 1000);
  }

  function confirmSubmit() {
    const answeredCount = Object.keys(userAnswers).length;
    document.getElementById("confirmAnsweredSummary").innerText = 
      `Anda telah menjawab ${answeredCount} dari ${questionsData.length} soal. Apakah Anda yakin ingin mengakhiri dan menyimpan jawaban?`;
    document.getElementById("modalConfirmSubmit").classList.remove("hidden");
  }

  function confirmStartPR() {
    document.getElementById("modalStartPRName").innerText = document.getElementById("prTitleHeader").innerText;
    document.getElementById("modalStartPRTotal").innerText = document.getElementById("prTotalQuestions").innerText;
    document.getElementById("modalStartPRDuration").innerText = document.getElementById("prDuration").innerText;
    document.getElementById("modalConfirmStart").classList.remove("hidden");
  }

  function closeModalConfirmStart() {
    document.getElementById("modalConfirmStart").classList.add("hidden");
  }

  function closeModalConfirm() {
    document.getElementById("modalConfirmSubmit").classList.add("hidden");
  }

  function submitFinalAnswers() {
    closeModalConfirm();
    clearInterval(timerInterval);
    // Show completion page instead of modal
    document.getElementById('viewQuiz').classList.add('hidden');
    document.getElementById('viewInstruction').classList.add('hidden');
    document.getElementById('viewCompletion').classList.remove('hidden');
    renderCompletionPage();
  }

  function openModalNilaiPR() {
    document.getElementById("modalNilaiPR").classList.remove("hidden");
  }

  function closeModalNilaiPR() {
    document.getElementById("modalNilaiPR").classList.add("hidden");
  }

  function toggleMobileNav() {
    document.getElementById('mobileNav').classList.toggle('hidden');
    document.getElementById('menuIconOpen').classList.toggle('hidden');
    document.getElementById('menuIconClose').classList.toggle('hidden');
  }

  document.addEventListener('click', function(e) {
    const toggle = document.getElementById('profileToggle');
    const menu = document.getElementById('profileMenu');
    if (toggle && menu && !toggle.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.add('hidden');
    }
  });