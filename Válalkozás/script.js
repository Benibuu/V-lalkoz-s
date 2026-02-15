// Megvárjuk, amíg az oldal teljesen betölt
document.addEventListener('DOMContentLoaded', () => {
    
    const calcBtn = document.getElementById('calcBtn');
    const roomInput = document.getElementById('roomCount');
    const resultText = document.getElementById('result');

    // Kalkulátor funkció
    calcBtn.addEventListener('click', () => {
        const rooms = parseInt(roomInput.value);
        
        if (rooms > 0) {
            const minBoxes = rooms * 15;
            const maxBoxes = (rooms * 15) + 10;
            
            resultText.style.opacity = 0;
            calcBtn.style.transform = "scale(0.95)";
            
            setTimeout(() => {
                resultText.innerHTML = `<strong>Javaslat:</strong> ${minBoxes}-${maxBoxes} db doboz a zökkenőmentes költözéshez.`;
                resultText.style.opacity = 1;
                calcBtn.style.transform = "scale(1)";
            }, 200);
        } else {
            alert("Kérlek, adj meg egy érvényes szobaszámot!");
        }
    });

    // Sima görgetés az anchor linkekhez
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Scroll animáció - elemek megjelenítése amikor betöltődnek
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elemek megfigyelése scroll animációhoz
    document.querySelectorAll('.problem-card, .target-card, .business-card, .team-card, .price-card').forEach(el => {
        observer.observe(el);
    });

    // Kattintási ripple effekt gomboknak
    function addRippleEffect(event) {
        const button = event.currentTarget;
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        button.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    }

    // Ripple effekt gombokra
    document.querySelectorAll('.btn-main, .btn-buy, .btn-nav, #calcBtn').forEach(btn => {
        btn.addEventListener('click', addRippleEffect);
    });

    // Enter gomb a kalkulátornál
    roomInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            calcBtn.click();
        }
    });
});