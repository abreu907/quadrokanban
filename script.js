const listas = document.querySelectorAll('.lista');
const btnAdicionar = document.querySelector('#btnAdicionar');
const inputTarefa = document.querySelector('#inputTarefa');

function atualizarContadores() {
  document.querySelector('#count-nova').textContent = document.querySelectorAll('#nova .cartao').length;
  document.querySelector('#count-todo').textContent = document.querySelectorAll('#todo .cartao').length;
  document.querySelector('#count-doing').textContent = document.querySelectorAll('#doing .cartao').length;
  document.querySelector('#count-done').textContent = document.querySelectorAll('#done .cartao').length;
}

function criarCartao(texto) {
  const cartao = document.createElement('div');
  cartao.classList.add('cartao');
  cartao.setAttribute('draggable', 'true');
  cartao.textContent = texto;

  cartao.addEventListener('dragstart', () => {
    cartao.classList.add('arrastando');
  });

  cartao.addEventListener('dragend', () => {
    cartao.classList.remove('arrastando');
    atualizarContadores();
  });

  return cartao;
}

btnAdicionar.addEventListener('click', () => {
  const texto = inputTarefa.value.trim();
  if (texto !== '') {
    const cartao = criarCartao(texto);
    document.querySelector('#nova').appendChild(cartao);
    inputTarefa.value = '';
    atualizarContadores();
  }
});

inputTarefa.addEventListener('keypress', e => {
  if (e.key === 'Enter') {
    btnAdicionar.click();
  }
});

listas.forEach(lista => {
  lista.addEventListener('dragover', e => {
    e.preventDefault();
  });

  lista.addEventListener('drop', e => {
    e.preventDefault();
    const cartao = document.querySelector('.arrastando');
    if (cartao && lista.id !== 'nova') {
      lista.appendChild(cartao);
      atualizarContadores();
    }
  });
});

atualizarContadores();
