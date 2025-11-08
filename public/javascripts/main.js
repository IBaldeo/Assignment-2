document.addEventListener('DOMContentLoaded', function(){
  const navLinks = document.querySelectorAll('#navMenu a.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function onScroll(){
    const scrollPos = window.scrollY + 90;
    sections.forEach(sec => {
      if (sec.offsetTop <= scrollPos && (sec.offsetTop + sec.offsetHeight) > scrollPos){
        const id = sec.getAttribute('id');
        document.querySelectorAll('.nav-link').forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#'+id);
        });
      }
    });
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  // Contact form frontend validation
  const form = document.getElementById('contactForm');
  const alert = document.getElementById('formAlert');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }
    alert.classList.remove('d-none');
    form.reset();
    form.classList.remove('was-validated');
    setTimeout(()=> alert.classList.add('d-none'), 4000);
  });
});
