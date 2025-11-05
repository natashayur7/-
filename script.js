// Премиум JavaScript для сайта ООО "Витязь"
document.addEventListener('DOMContentLoaded', function() {
    console.log('Сайт загружается...');

    // ========== АНИМАЦИИ ПРИ СКРОЛЛЕ ==========
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Наблюдаем за всеми элементами с анимацией
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // ========== ИЗМЕНЕНИЕ ШАПКИ ПРИ СКРОЛЛЕ ==========
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ========== ОБРАБОТКА ФОРМЫ ==========
    const form = document.querySelector('.form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Останавливаем отправку формы
            
            // Получаем данные из формы
            const name = form.querySelector('input[type="text"]').value;
            const phone = form.querySelector('input[type="tel"]').value;
            const message = form.querySelector('textarea').value;
            
            // Валидация формы
            if (!name || !phone) {
                alert('Пожалуйста, заполните имя и телефон');
                return;
            }

            // Показываем красивый алерт вместо стандартного
            showPremiumAlert(name, phone);
            
            // Очищаем форму
            form.reset();
        });
    }

    // ========== ПЛАВНАЯ ПРОКРУТКА ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========== ПРЕМИУМ УВЕДОМЛЕНИЯ ==========
    function showPremiumAlert(name, phone) {
        // Создаем красивый алерт вместо стандартного
        const alertOverlay = document.createElement('div');
        alertOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            backdrop-filter: blur(10px);
        `;
        
        const alertBox = document.createElement('div');
        alertBox.style.cssText = `
            background: white;
            padding: 40px;
            border-radius: 20px;
            text-align: center;
            max-width: 400px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            transform: scale(0.8);
            animation: alertAppear 0.5s ease-out forwards;
        `;
        
        alertBox.innerHTML = `
            <div style="font-size: 48px; margin-bottom: 20px;">🎉</div>
            <h3 style="color: #1e40af; margin-bottom: 15px; font-size: 24px;">Спасибо, ${name}!</h3>
            <p style="color: #6b7280; margin-bottom: 25px; line-height: 1.6;">
                Ваша заявка принята. Мы свяжемся с вами по номеру <strong>${phone}</strong> в течение 30 минут.
            </p>
            <button onclick="this.parentElement.parentElement.remove()" 
                    style="background: linear-gradient(135deg, #1e40af, #3b82f6); 
                           color: white; 
                           border: none; 
                           padding: 12px 30px; 
                           border-radius: 25px; 
                           cursor: pointer; 
                           font-weight: 600;
                           transition: all 0.3s ease;">
                Понятно
            </button>
        `;
        
        alertOverlay.appendChild(alertBox);
        document.body.appendChild(alertOverlay);
        
        // Автоматически закрываем через 5 секунд
        setTimeout(() => {
            if (alertOverlay.parentNode) {
                alertOverlay.remove();
            }
        }, 5000);
    }

    // ========== ПАРАЛЛАКС ЭФФЕКТ ДЛЯ ГЛАВНОГО ЭКРАНА ==========
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    // ========== МОДАЛЬНОЕ ОКНО "ОБСУДИТЬ СОТРУДНИЧЕСТВО" ==========
    const modal = document.getElementById('cooperationModal');
    const openModalBtn = document.querySelector('.cta-button');
    const closeModalBtn = document.querySelector('.close');
    const cooperationForm = document.getElementById('cooperationForm');

    // Открытие модального окна
    openModalBtn.addEventListener('click', function() {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });

    // Закрытие модального окна
    closeModalBtn.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    // Закрытие при клике вне окна
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Обработка формы в модальном окне
    cooperationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('coopName').value;
        const phone = document.getElementById('coopPhone').value;
        const consent = document.getElementById('coopConsent').checked;
        
        if (!name || !phone || !consent) {
            alert('Пожалуйста, заполните все поля и дайте согласие на обработку данных');
            return;
        }
        
        // Показываем уведомление
        showPremiumAlert(name, phone);
        
        // Закрываем модальное окно
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Очищаем форму
        cooperationForm.reset();
    });

    console.log('Все скрипты загружены успешно!');
});



// Добавляем стили для анимации алерта
const alertStyle = document.createElement('style');
alertStyle.textContent = `
    @keyframes alertAppear {
        to {
            transform: scale(1);
        }
    }
`;

document.head.appendChild(alertStyle);
