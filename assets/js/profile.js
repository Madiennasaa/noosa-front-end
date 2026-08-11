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