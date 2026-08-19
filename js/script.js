const gatinho = document.querySelector('.gatinho');
const pipe = document.querySelector('.pipe');

const jump = () => {
    gatinho.classList.add('jump');

    setTimeout(()=> {
        gatinho.classList.remove('jump');
    }, 500);
}

const loop = setInterval(() => {

    console.log('loop')

    const pipePosition = pipe.offsetLeft;
    const gatinhoPosition = +window.getComputedStyle(gatinho).bottom.replace('px', '');

    
    if (pipePosition <= 80 && pipePosition > 0 && gatinhoPosition < 40){

        pipe.style.animation = 'none';
        pipe.style.left = `${pipePosition}px`

        gatinho.style.animation = 'none';
        gatinho.style.bottom = `${gatinhoPosition}px`;

        gatinho.src = './imagens/GameOver.png';
        gatinho.style.width = '120px'
        gatinho.style.marginLeft = '50px';

        clearInterval(loop);

    }

}, 10)


document.addEventListener('keydown', jump);