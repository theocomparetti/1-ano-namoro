/**
 * ==========================================
 * CONTADOR DE TEMPO (1 Ano de Namoro)
 * ==========================================
 */

// Insira a data exata em que o namoro de vocês começou
// Lembre-se: no JS, os meses começam em 0 (Jan = 0, Fev = 1... Mai = 4)
// Formato: Ano, Mês, Dia, Hora, Minuto, Segundo
const startDate = new Date(2025, 4, 21, 0, 0, 0); // 21 de Maio de 2025

function updateCountdown() {
    const now = new Date();
    
    // Cálculo preciso de anos, meses e dias considerando os dias de cada mês
    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();

    if (days < 0) {
        months--;
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
    }
    
    if (months < 0) {
        years--;
        months += 12;
    }

    const diff = now.getTime() - startDate.getTime();

    if (diff > 0) {
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        document.getElementById('years').innerText = years.toString().padStart(2, '0');
        document.getElementById('months').innerText = months.toString().padStart(2, '0');
        document.getElementById('days').innerText = days.toString().padStart(2, '0');
        document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
        document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');
    }
}

// Inicia o intervalo de atualização a cada 1000ms (1 segundo)
setInterval(updateCountdown, 1000);
updateCountdown(); // Chamada inicial para não esperar o primeiro segundo


/**
 * ==========================================
 * EFEITO DE PARTÍCULAS NO BACKGROUND (Canvas)
 * ==========================================
 * Cria partículas (bolinhas douradas e brancas translúcidas) 
 * subindo suavemente ao longo de todo o fundo da página.
 */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');

let particlesArray = [];
let w, h;

// Função para inicializar as dimensões do Canvas baseadas no tamanho da janela
function initCanvas() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
}

// Recalcular as dimensões caso o usuário redimensione a janela (Responsividade)
window.addEventListener('resize', () => {
    initCanvas();
    createParticles();
});

// Classe que define as propriedades e comportamentos de cada Partícula
class Particle {
    constructor() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        // Tamanhos variados para criar percepção de profundidade
        this.size = Math.random() * 2 + 0.5; 
        
        // Velocidade suave horizontal e vertical (subindo magicamente mais devagar)
        this.speedX = Math.random() * 0.3 - 0.15;
        this.speedY = Math.random() * -0.3 - 0.1; 
        
        // Define cor aleatória entre branco translúcido e dourado
        const isGold = Math.random() > 0.5;
        this.color = isGold 
            ? `rgba(212, 175, 55, ${Math.random() * 0.5 + 0.1})` // Gold
            : `rgba(255, 255, 255, ${Math.random() * 0.3 + 0.1})`; // White
    }
    
    // Atualiza a posição a cada frame
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // Se a partícula sair pelo topo da tela, ressurge aleatoriamente na base
        if (this.y < 0) {
            this.y = h;
            this.x = Math.random() * w;
        }
        
        // Rebate nas paredes laterais
        if (this.x < 0 || this.x > w) {
            this.speedX = -this.speedX;
        }
    }
    
    // Renderiza a partícula na tela
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Preenche o array com instâncias de partículas
function createParticles() {
    particlesArray = [];
    // A quantidade de partículas é calculada dinamicamente pelo tamanho da tela
    const numberOfParticles = Math.floor((w * h) / 9000); 
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

// Loop de animação que roda a ~60 frames por segundo
function animateParticles() {
    ctx.clearRect(0, 0, w, h); // Limpa o frame anterior
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update(); // Move
        particlesArray[i].draw();   // Desenha
    }
    requestAnimationFrame(animateParticles);
}

// Gatilhos de inicialização
initCanvas();
createParticles();
/**
 * ==========================================
 * LÓGICA DO MODAL (BOTÃO FUJÃO)
 * ==========================================
 */
const modal = document.getElementById('entrance-modal');
const btnYes = document.getElementById('btn-yes');
const btnNo = document.getElementById('btn-no');

// Move o botão "Não" ao tentar passar o mouse ou tocar
function moveButton(e) {
    e.preventDefault();
    
    // Define a posição como fixed para poder mover por toda a tela
    btnNo.style.position = 'fixed';
    
    // Limites de tela para o botão não sair da tela
    const maxX = window.innerWidth - btnNo.offsetWidth - 20;
    const maxY = window.innerHeight - btnNo.offsetHeight - 20;
    
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);
    
    btnNo.style.left = randomX + 'px';
    btnNo.style.top = randomY + 'px';
}

btnNo.addEventListener('mouseover', moveButton);
btnNo.addEventListener('touchstart', moveButton); // Para funcionar no celular

// Ação do "Sim" (Desbloqueia a tela)
btnYes.addEventListener('click', () => {
    // Some com o modal e libera a rolagem da página
    modal.style.display = 'none';
    document.body.classList.remove('modal-active');
});

/**
 * ==========================================
 * LIGHTBOX GALERIA POLAROID
 * ==========================================
 */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close-lightbox');

if (lightbox && lightboxImg && closeBtn) {
    document.querySelectorAll('.polaroid img').forEach(img => {
        img.addEventListener('click', () => {
            lightbox.style.display = 'flex';
            lightboxImg.src = img.src;
            document.body.classList.add('modal-active'); // Trava o scroll
        });
    });

    closeBtn.addEventListener('click', () => {
        lightbox.style.display = 'none';
        document.body.classList.remove('modal-active');
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightboxImg) {
            lightbox.style.display = 'none';
            document.body.classList.remove('modal-active');
        }
    });
}

/**
 * ==========================================
 * EFEITO TYPEWRITER (CARTA FINAL)
 * ==========================================
 */
const letterTexts = [
    "Meu amor, Vitória Kelly,",
    "Cada dia desse nosso primeiro ano juntos me mostrou o quão especial é dividir a vida com você. Nossas risadas, nossos momentos e nossas diferenças.",
    "Que este seja apenas o começo de incontáveis anos que teremos pela frente. Obrigado por ser minha companheira, aguentar as minhas idas ao estádio, ser meu porto seguro, ser minha paz e o meu grande amor. Comprei uma lembrancinha para demonstrar um pouco do meu amor por você. Te amo!"
];

const typewriterContainer = document.getElementById('typewriter-container');
const typewriterSignature = document.getElementById('typewriter-signature');

let currentParagraph = 0;
let currentChar = 0;
let isTyping = false;

function typeWriter() {
    if (currentParagraph < letterTexts.length) {
        if (currentChar === 0) {
            const p = document.createElement('p');
            typewriterContainer.appendChild(p);
        }
        
        const pTags = typewriterContainer.querySelectorAll('p');
        const currentP = pTags[pTags.length - 1];
        
        currentP.innerHTML += letterTexts[currentParagraph].charAt(currentChar);
        currentChar++;
        
        if (currentChar >= letterTexts[currentParagraph].length) {
            currentParagraph++;
            currentChar = 0;
            setTimeout(typeWriter, 600); // Pausa maior entre parágrafos
        } else {
            setTimeout(typeWriter, 35); // Velocidade de digitação
        }
    } else {
        typewriterSignature.style.opacity = '1'; // Mostra a assinatura
    }
}

// Observador para detectar quando o usuário chega na seção da carta
const letterSection = document.getElementById('letter');
if (letterSection && typewriterContainer) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !isTyping) {
                isTyping = true;
                typewriterContainer.innerHTML = ''; 
                typeWriter();
                observer.disconnect(); // Animação roda apenas 1 vez
            }
        });
    }, { threshold: 0.3 });

    observer.observe(letterSection);
}
