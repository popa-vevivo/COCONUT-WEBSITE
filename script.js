/* =========================
   КОКОС MOBILE JS
========================= */

/* ===== POPUP AUTO HIDE ===== */

const popup = document.querySelector('.popup');

setTimeout(() => {

    popup.style.opacity = '0';
    popup.style.transform = 'translateY(50px)';

}, 5000);


/* ===== BUTTONS ===== */

const buttons = document.querySelectorAll('.btn, .tariff-btn');

buttons.forEach(button => {

    button.addEventListener('click', (e) => {

        e.preventDefault();

        alert('🥥 Добро пожаловать в КОКОС!\n\nВаша заявка почти отправлена.');

    });

});


/* ===== RANDOM SIGNAL ===== */

const signalTexts = [

    '📶 Сигнал: ИДЕАЛЬНЫЙ',
    '📶 Сигнал: ЛОВИТ ВЕЗДЕ',
    '📶 Сигнал: ДАЖЕ В ЛИФТЕ',
    '📶 Сигнал: У НАГИЕВА',
    '📶 Сигнал: 5G В ОБЩАГЕ',
    '📶 Сигнал: НАГИЕВ В СЕТИ'

];

const signalElement = document.createElement('div');

signalElement.style.position = 'fixed';
signalElement.style.top = '100px';
signalElement.style.right = '20px';

signalElement.style.background = '#b6ff00';
signalElement.style.color = 'black';

signalElement.style.padding = '15px 20px';

signalElement.style.borderRadius = '15px';

signalElement.style.fontWeight = '700';

signalElement.style.zIndex = '999';

signalElement.style.boxShadow =
'0 0 20px rgba(182,255,0,0.4)';

document.body.appendChild(signalElement);

function updateSignal(){

    const randomText =
    signalTexts[Math.floor(Math.random() * signalTexts.length)];

    signalElement.innerText = randomText;

}

updateSignal();

setInterval(updateSignal, 3000);


/* ===== FLOATING COCONUTS ===== */

for(let i = 0; i < 12; i++){

    const coconut = document.createElement('div');

    coconut.innerText = '🥥';

    coconut.style.position = 'fixed';

    coconut.style.left =
    Math.random() * 100 + 'vw';

    coconut.style.top =
    Math.random() * 100 + 'vh';

    coconut.style.fontSize =
    (20 + Math.random() * 40) + 'px';

    coconut.style.opacity = '0.08';

    coconut.style.pointerEvents = 'none';

    coconut.style.zIndex = '-1';

    coconut.style.animation =
    `floatCoconut ${4 + Math.random() * 6}s infinite ease-in-out`;

    document.body.appendChild(coconut);

}


/* ===== ANIMATION STYLE ===== */

const style = document.createElement('style');

style.innerHTML = `

@keyframes floatCoconut {

    0%{
        transform:translateY(0px) rotate(0deg);
    }

    50%{
        transform:translateY(-20px) rotate(10deg);
    }

    100%{
        transform:translateY(0px) rotate(0deg);
    }

}

`;

document.head.appendChild(style);


/* ===== SCROLL ANIMATION ===== */

const cards = document.querySelectorAll(
'.feature-card, .tariff-card, .review'
);

function revealCards(){

    cards.forEach(card => {

        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < window.innerHeight - 100){

            card.style.opacity = '1';

            card.style.transform = 'translateY(0px)';

        }

    });

}

cards.forEach(card => {

    card.style.opacity = '0';

    card.style.transform = 'translateY(50px)';

    card.style.transition = '1s';

});

window.addEventListener('scroll', revealCards);

revealCards();


/* ===== FAKE LOADING ===== */

window.addEventListener('load', () => {

    const loader = document.createElement('div');

    loader.style.position = 'fixed';

    loader.style.top = '0';
    loader.style.left = '0';

    loader.style.width = '100%';
    loader.style.height = '100%';

    loader.style.background = 'black';

    loader.style.display = 'flex';

    loader.style.alignItems = 'center';

    loader.style.justifyContent = 'center';

    loader.style.flexDirection = 'column';

    loader.style.zIndex = '99999';

    loader.innerHTML = `

        <h1 style="
        color:#b6ff00;
        font-size:80px;
        font-family:Montserrat;
        ">
        КОКОС
        </h1>

        <p style="
        color:white;
        margin-top:20px;
        font-size:22px;
        ">
        подключение к кокосовым вышкам...
        </p>

    `;

    document.body.appendChild(loader);

    setTimeout(() => {

        loader.style.transition = '1s';

        loader.style.opacity = '0';

        setTimeout(() => {

            loader.remove();

        },1000);

    },2000);

});


/* ===== SECRET MODE ===== */

document.addEventListener('keydown', (e) => {

    if(e.key.toLowerCase() === 'k'){

        document.body.style.filter =
        'hue-rotate(90deg) saturate(1.5)';

        alert('🥥 KOKOS SECRET MODE ACTIVATED');

    }

});


/* ===== RANDOM REVIEW ===== */

const reviews = [

    '🥥 КОКОС поймал сеть в холодильнике.',
    '📶 Интернет появился быстрее зарплаты.',
    '🥥 Даже сосед подключился.',
    '📡 Связь мощнее чем Wi-Fi в универе.',
    '🥥 Теперь ловит даже в туалете.'

];

setInterval(() => {

    const review =
    reviews[Math.floor(Math.random() * reviews.length)];

    console.log(review);

}, 4000);