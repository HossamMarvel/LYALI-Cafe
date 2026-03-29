// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

const menuToggle = document.getElementById('menu-toggle');
const menuDropdown = document.getElementById('menu-dropdown');
const drinksToggle = document.getElementById('drinks-toggle');
const drinksSubmenu = document.getElementById('drinks-submenu');

if (menuToggle && menuDropdown) {
  menuToggle.addEventListener('click', function (e) {
    e.preventDefault();
    menuDropdown.classList.toggle('show');
    drinksSubmenu.classList.remove('show');
  });
}

if (drinksToggle && drinksSubmenu) {
  drinksToggle.addEventListener('click', function (e) {
    e.preventDefault();
    drinksSubmenu.classList.toggle('show');
  });
}

document.addEventListener('click', function (e) {
  if (!e.target.closest('.dropdown')) {
    menuDropdown.classList.remove('show');
    drinksSubmenu.classList.remove('show');
  }
});

const heroMenuBtn = document.getElementById('heroMenuBtn');
const heroDropdownList = document.getElementById('heroDropdownList');

if (heroMenuBtn && heroDropdownList) {
  heroMenuBtn.addEventListener('click', function (e) {
    e.preventDefault();
    heroDropdownList.classList.toggle('show');
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.hero-menu-dropdown')) {
      heroDropdownList.classList.remove('show');
    }
  });
}

