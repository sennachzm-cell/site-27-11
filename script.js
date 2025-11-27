let imagemIndex = 0;
const imagens = document.querySelectorAll('.carrossel img');

function proximaImagem() {
  imagens[imagemIndex].classList.remove('ativo');
  imagemIndex = (imagemIndex + 1) % imagens.length;
  imagens[imagemIndex].classList.add('ativo');
}

setInterval(proximaImagem, 3000);