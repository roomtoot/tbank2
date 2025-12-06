const trigger = document.getElementById('trigger');
const menu = document.getElementById('menu');


trigger.addEventListener('click', () => {
  menu.classList.toggle('show');
});



document.addEventListener('click', (e) => {
  if (!menu.contains(e.target) && !trigger.contains(e.target)) {
    menu.classList.remove('show');
  }
});