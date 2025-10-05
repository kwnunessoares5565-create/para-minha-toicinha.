const message = `Bom meu amor, hoje é o seu dia meu bem, eu quero que vc saiba q eu te amo para sempre, pode contar comigo pra tudo meu bem, vc me orgulha cada dia mais e mais, eu fico super orgulhoso da mulher q vc vem se tornando, eu ja chorei e choro muito com medo de nao conseguir realizar todos os meus sonhos com vc, vc é muito especial pra mim meu amor, desculpa o textinho pequeno mas, FELIZ ANIVERSARIO MEU AMOR, EU TE AMO MUITOO.`;

const typingText = document.getElementById('love-text');
const timer = document.getElementById('timer');

let index = 0;

function type() {
  if (index < message.length) {
    typingText.innerHTML += message.charAt(index);
    index++;
    setTimeout(type, 50);
  }
}

function updateTimer() {
  const now = new Date();
  const diff = now - startDate;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  timer.textContent = `${days} dias`;
}

document.getElementById('enter-button').addEventListener('click', () => {
  document.getElementById('intro-screen').style.display = 'none';
  document.getElementById('main-content').classList.remove('hidden');

  type();

  document.getElementById('audio').play();

  updateTimer(); // atualiza o timer assim que aparecer
  setInterval(updateTimer, 60000); // atualiza a cada 1 minuto
});

// Define a data aqui (não esqueça dessa linha!)
const startDate = new Date('2023-03-05T00:00:00');
