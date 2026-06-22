// ===============================
// БУРГЕР-МЕНЮ
// ===============================
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    nav.classList.toggle('active');
});

// Закрываем меню при клике на ссылку
const navLinks = document.querySelectorAll('.nav__link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        burger.classList.remove('active');
        nav.classList.remove('active');
    });
});


// ===============================
// КНОПКА "НАВЕРХ"
// ===============================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('active');
    } else {
        scrollTopBtn.classList.remove('active');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ===============================
// АНИМАЦИЯ СЧЁТЧИКОВ
// ===============================
const counters = document.querySelectorAll('.counter__number');
let countersStarted = false;

function animateCounter(counter) {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000; // 2 секунды
    const step = target / (duration / 16); // 60 FPS
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            counter.textContent = target;
            clearInterval(timer);
        } else {
            counter.textContent = Math.floor(current);
        }
    }, 16);
}

// Запускаем счётчики когда они появляются на экране
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !countersStarted) {
            countersStarted = true;
            counters.forEach(counter => animateCounter(counter));
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero__stats');
if (heroStats) counterObserver.observe(heroStats);


// ===============================
// FAQ АККОРДЕОН
// ===============================
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-item__question');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Закрываем все остальные FAQ
        faqItems.forEach(faq => faq.classList.remove('active'));
        
        // Открываем текущий (если он был закрыт)
        if (!isActive) {
            item.classList.add('active');
        }
    });
});


// ===============================
// АНИМАЦИЯ ПОЯВЛЕНИЯ СЕКЦИЙ
// ===============================
const animateElements = document.querySelectorAll('.service-card, .process-step, .case, .review, .faq-item, .contacts__info, .contacts__form');

animateElements.forEach(el => {
    el.classList.add('animate');
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
});

animateElements.forEach(el => observer.observe(el));


// ===============================
// ОБРАБОТКА ФОРМЫ
// ===============================
const form = document.querySelector('.contacts__form');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const inputs = form.querySelectorAll('.form__input:not(.form__textarea)');
    let allFilled = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            allFilled = false;
            input.style.borderColor = '#e63946';
        } else {
            input.style.borderColor = '';
        }
    });
    
    if (allFilled) {
        alert('✅ Заявка отправлена! Мы перезвоним вам в течение 10 минут.');
        form.reset();
    } else {
        alert('⚠️ Пожалуйста, заполните все обязательные поля!');
    }
});


// ===============================
// ЭФФЕКТ ШАПКИ ПРИ СКРОЛЛЕ
// ===============================
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.padding = '15px 0';
        header.style.background = 'rgba(10, 10, 10, 0.98)';
    } else {
        header.style.padding = '20px 0';
        header.style.background = 'rgba(10, 10, 10, 0.95)';
    }
});


// ===============================
// АКТИВНАЯ ССЫЛКА ПРИ СКРОЛЛЕ
// ===============================
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const link = document.querySelector(`.nav__link[href="#${sectionId}"]`);
        
        if (link) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                link.style.color = '#e63946';
            } else {
                link.style.color = '';
            }
        }
    });
});


// ===============================
// ПРИВЕТСТВИЕ В КОНСОЛИ
// ===============================
console.log('%c🚗 AutoPro - сайт загружен!', 'color: #e63946; font-size: 18px; font-weight: bold;');
console.log('%cРазработано: Webly', 'color: #ffffff; font-size: 12px;');