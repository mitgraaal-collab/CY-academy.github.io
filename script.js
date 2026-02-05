// 1. ПРИЦЕЛ И ФОНАРИК
const cursor = document.getElementById('cs-cursor');
let spreadTimeout;

document.addEventListener('mousemove', e => {
    const x = e.clientX;
    const y = e.clientY;

    document.documentElement.style.setProperty('--x', x + 'px');
    document.documentElement.style.setProperty('--y', y + 'px');

    if (cursor) {
        cursor.style.left = x + 'px';
        cursor.style.top = y + 'px';
        cursor.style.setProperty('--spread', '15px'); // Расширение при движении

        clearTimeout(spreadTimeout);
        spreadTimeout = setTimeout(() => {
            cursor.style.setProperty('--spread', '8px'); // Сужение в покое
        }, 100);
    }
});
// 1. УПРАВЛЕНИЕ БУРГЕР-МЕНЮ
const burger = document.getElementById('burger-menu-icon');
const nav = document.getElementById('nav-menu');

if (burger) {
    burger.addEventListener('click', () => {
        nav.classList.toggle('active');
    });
}

// 2. УПРАВЛЕНИЕ МОДАЛЬНЫМ ОКНОМ
function openModal(nick, role, rating, adr, desc, imgSrc) {
    document.getElementById('m-nick').innerText = nick;
    document.getElementById('m-role').innerText = role;
    document.getElementById('m-rating').innerText = rating;
    document.getElementById('m-adr').innerText = adr;
    document.getElementById('m-desc').innerText = desc;
    
    const imgTag = document.getElementById('m-img');
    const txtTag = document.getElementById('m-photo-text');

    if (imgSrc && imgSrc !== '') {
        imgTag.src = imgSrc;
        imgTag.style.display = 'block';
        txtTag.style.display = 'none';
    } else {
        imgTag.style.display = 'none';
        txtTag.style.display = 'block';
    }
    
    document.getElementById('playerModal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('playerModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Привязка закрытия
const closeBtn = document.getElementById('close-btn');
if (closeBtn) closeBtn.onclick = closeModal;

window.onclick = function(event) {
    const modal = document.getElementById('playerModal');
    if (event.target == modal) closeModal();
}

// 3. ОТПРАВКА ФОРМЫ
const form = document.getElementById('academyForm');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        this.style.display = 'none';
        document.getElementById('formSuccess').style.display = 'block';
    });
}

// 4. КОНФИГУРАЦИЯ ЧАСТИЦ
if (typeof particlesJS !== 'undefined') {
    particlesJS("particles-js", {
        "particles": {
            "number": { "value": 100 },
            "color": { "value": "#ff7b00" },
            "shape": { "type": "circle" },
            "opacity": { "value": 0.5, "random": true },
            "size": { "value": 2, "random": true },
            "line_linked": { "enable": true, "distance": 150, "color": "#ff7b00", "opacity": 0.2 },
            "move": { "enable": true, "speed": 1.5 }
        },
        "interactivity": {
            "events": { "onhover": { "enable": true, "mode": "grab" } }
        }
    });
}