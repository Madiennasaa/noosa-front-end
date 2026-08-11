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
  

  function togglePw(id, btn){
    var el = document.getElementById(id);
    el.type = el.type === 'password' ? 'text' : 'password';
  }
  function checkStrength(){
    var val = document.getElementById('pw-baru').value;
    var bars = document.querySelectorAll('#strengthBars span');
    var score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val) && /[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val) && val.length >= 10) score++;
    var colors = ['var(--hair)', '#C24B4B', '#C9A24B', '#3F8A5F'];
    bars.forEach(function(bar, i){
      bar.style.background = i < score ? colors[score] : 'var(--hair)';
    });
  }