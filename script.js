// Back to Top Button
const backBtn = document.createElement('div');
backBtn.className = 'back-to-top';
backBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
document.body.appendChild(backBtn);

window.addEventListener('scroll', () => {
    if(window.scrollY > 300) {
        backBtn.classList.add('show');
    } else {
        backBtn.classList.remove('show');
    }
});

backBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Mobile Menu Toggle (optional - add if you want mobile menu)
const mobileMenuBtn = document.createElement('div');
mobileMenuBtn.className = 'mobile-menu-btn';
mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
mobileMenuBtn.style.display = 'none';
mobileMenuBtn.style.cursor = 'pointer';
mobileMenuBtn.style.fontSize = '1.8rem';
mobileMenuBtn.style.color = 'var(--espresso)';

// Only show on mobile
if(window.innerWidth <= 900) {
    const navContainer = document.querySelector('.nav-container');
    const navLinks = document.querySelector('.nav-links');
    if(navContainer && navLinks) {
        mobileMenuBtn.style.display = 'block';
        navContainer.querySelector('.logo').after(mobileMenuBtn);
        
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
}

// Console log
console.log('Haven Suites Hotel Website Ready - All bookings via Facebook Messenger');