const menus = document.querySelectorAll('.header ul li a');
const sections = document.querySelectorAll('.section');

menus.forEach(link =>{
   link.addEventListener('click', () =>{
      document.querySelector('.active').classList.remove('active');
      link.classList.add('active');
   })
});