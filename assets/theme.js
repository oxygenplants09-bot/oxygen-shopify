// mobile menu toggle
document.addEventListener('DOMContentLoaded', function(){
  var toggle = document.getElementById('mobile-menu-toggle');
  var menu = document.getElementById('mobile-menu');
  if(toggle && menu){
    toggle.addEventListener('click', function(){
      if(menu.hasAttribute('hidden')){
        menu.removeAttribute('hidden');
      } else {
        menu.setAttribute('hidden', '');
      }
    });
  }

  // quantity buttons on product page
  document.querySelectorAll('.qty-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      var action = btn.getAttribute('data-action');
      var input = document.getElementById('qty-input');
      if(!input) return;
      var val = parseInt(input.value || '1', 10);
      if(action === 'increment') input.value = val + 1;
      if(action === 'decrement') input.value = Math.max(1, val - 1);
    });
  });
});