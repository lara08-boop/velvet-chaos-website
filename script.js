const form=document.getElementById('signupForm');
form.addEventListener('submit',function(event){event.preventDefault();document.getElementById('formMessage').textContent='Thanks for joining us! (Demo form — no email was sent.)';form.reset();});
// Close the mobile navigation after a section link is selected.
document.querySelectorAll('#navMenu .nav-link').forEach(link=>link.addEventListener('click',()=>{const menu=document.getElementById('navMenu');if(menu.classList.contains('show'))bootstrap.Collapse.getOrCreateInstance(menu).hide();}));
