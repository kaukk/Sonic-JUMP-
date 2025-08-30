// Seleciona os elementos principais do jogo
const sonic = document.querySelector('.sonic');
const gameBoard = document.querySelector('.game-board');

// Função de pulo (continua a mesma)
const jump = () => {
    sonic.classList.add('jump');
    setTimeout(() => {
        sonic.classList.remove('jump');
    }, 500);
}

// Função para criar canos
const spawnPipe = () => {
    const pipe = document.createElement('img');
    pipe.src = './images/pipe.png'; // Garanta que o caminho da imagem está correto
    pipe.classList.add('pipe');
    gameBoard.appendChild(pipe);

    // Remove o cano da tela após a animação terminar para não sobrecarregar o jogo
    setTimeout(() => {
        pipe.remove();
    }, 6000); // A animação do cano dura 5.5s, removemos após 6s
}

// Loop para verificar colisões (roda a cada 10ms)
const collisionLoop = setInterval(() => {
    // Pega a posição atual do Sonic
    const sonicPosition = +window.getComputedStyle(sonic).bottom.replace('px', '');

    // Pega TODOS os canos que estão na tela
    const allPipes = document.querySelectorAll('.pipe');

    // Verifica a colisão com cada um dos canos
    allPipes.forEach((pipe) => {
        const pipePosition = pipe.offsetLeft;

        // Condição de colisão
        if (pipePosition < 120 && pipePosition > 0 && sonicPosition < 80) {
            // Para a animação de todos os canos
            allPipes.forEach((p) => { 
                p.style.animation = 'none';
                p.style.left = `${p.offsetLeft}px`;
            });

            // Para a animação do Sonic
            sonic.style.animation = 'none';
            sonic.style.bottom = `${sonicPosition}px`;

            // Muda a imagem do Sonic para "game over"
            sonic.src = './images/game-over.png';
            sonic.style.width = '135px';
            sonic.style.marginLeft = '50px';

            // Para de criar novos canos
            clearInterval(pipeGenerator); 
            // Para de verificar colisões
            clearInterval(collisionLoop);
        }
    });
}, 10);

// Loop para criar novos canos
// O número 2000 (em ms) define a distância entre eles.
// Aumente para mais fácil, diminua para mais difícil.
const pipeGenerator = setInterval(spawnPipe, 2000);

// Adiciona o evento de pulo ao pressionar qualquer tecla
document.addEventListener('keydown', jump);