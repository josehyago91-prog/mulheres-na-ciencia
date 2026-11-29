// Dados biográficos e temáticos das cientistas
const women = [
  {
    id: 'ada',
    name: 'Ada Lovelace',
    years: '1815–1852',
    field: 'Matemática • computação',
    theme: 'cyber',
    icon: '⌘',
    image: 'img/ada.jpg',
    themeTitle: 'Ambientação: Máquina Analítica & Algoritmos',
    themeDesc: 'Grade lógica em azul-cobalto inspirada nos cartões perfurados e nos primeiros algoritmos computacionais.',
    motifs: ['Máquina Analítica', 'Números de Bernoulli', 'Lógica Simbólica'],
    short: 'Vislumbrou que máquinas poderiam manipular símbolos, não apenas números.',
    bio: 'Augusta Ada King, Condessa de Lovelace, foi uma matemática inglesa que colaborou com Charles Babbage em torno da Máquina Analítica, um projeto de computador mecânico de uso geral. Sua formação matemática e sua capacidade de explicar a máquina ajudaram a imaginar possibilidades que iam além dos cálculos.',
    achievements: [
      'Em suas notas sobre a Máquina Analítica, descreveu um método para calcular números de Bernoulli — frequentemente apontado como um dos primeiros algoritmos destinados a ser processados por uma máquina.',
      'Percebeu que, se fossem representados por símbolos, sons, imagens e outros elementos também poderiam ser manipulados por máquinas.',
      'Seu trabalho ficou conhecido sobretudo após a publicação das notas em 1843; a máquina de Babbage não chegou a ser construída integralmente em vida.'
    ],
    books: 'Não publicou um livro autoral. Seu texto mais conhecido é o conjunto de notas e tradução do artigo de Luigi Menabrea sobre a Máquina Analítica, publicado em 1843.'
  },
  {
    id: 'niede',
    name: 'Niède Guidon',
    years: '1933–',
    field: 'Arqueologia • pré-história',
    theme: 'arch',
    icon: '✺',
    image: 'img/niede.jpg',
    themeTitle: 'Ambientação: Arte Rupestre & Serra da Capivara',
    themeDesc: 'Tons terrosos e ocre inspirados nos pigmentos minerais das pinturas rupestres e nos paredões rochosos do Piauí.',
    motifs: ['Serra da Capivara', 'Pinturas Rupestres', 'Patrimônio Mundial'],
    short: 'Revolucionou os estudos sobre o povoamento das Américas e preservou a Serra da Capivara.',
    bio: 'Niède Guidon é uma arqueóloga brasileira de renome internacional, doutora pela Universidade de Paris (Sorbonne). A partir da década de 1970, liderou missões científicas no sudeste do Piauí que revelaram centenas de sítios arqueológicos com pinturas rupestres milenares e vestígios humanos que desafiaram as teorias tradicionais sobre a chegada do ser humano às Américas.',
    achievements: [
      'Liderou as pesquisas no sítio da Toca do Boqueirão da Pedra Furada, encontrando vestígios arqueológicos que abriram novos debates sobre a antiguidade da presença humana no continente americano.',
      'Foi peça fundamental para a criação do Parque Nacional Serra da Capivara (1979) e para seu reconhecimento como Patrimônio Cultural da Humanidade pela UNESCO em 1991.',
      'Fundou a Fundação Museu do Homem Americano (FUMDHAM), integrando pesquisa científica, preservação ambiental e desenvolvimento social das comunidades locais.'
    ],
    books: 'Autora e organizadora de diversos artigos científicos e obras de referência sobre arqueologia brasileira, incluindo trabalhos sobre a arte rupestre da Serra da Capivara e o povoamento pré-histórico do Nordeste.'
  },
  {
    id: 'tu',
    name: 'Tu Youyou',
    years: '1930–',
    field: 'Farmacologia • medicina',
    theme: 'med',
    icon: '✚',
    image: 'img/tu.webp',
    themeTitle: 'Ambientação: Botânica & Farmacologia Celular',
    themeDesc: 'Paleta verde-esmeralda inspirada na Artemisia annua e na síntese de compostos terapêuticos naturais.',
    motifs: ['Artemisinina', 'Artemisia annua', 'Nobel de Medicina'],
    short: 'Liderou pesquisas que contribuíram para tratamentos contra a malária.',
    bio: 'Tu Youyou é uma pesquisadora e farmacologista chinesa. Ao estudar textos tradicionais e investigar compostos de plantas, sua equipe identificou a artemisinina, substância que se tornou essencial no tratamento da malária. Seu trabalho aproximou conhecimentos históricos e métodos de pesquisa farmacológica.',
    achievements: [
      'A partir de uma investigação sistemática de remédios tradicionais, a equipe isolou a artemisinina da planta Artemisia annua (qinghao).',
      'A descoberta contribuiu para terapias combinadas à base de artemisinina, hoje fundamentais no combate à malária.',
      'Em 2015, recebeu o Nobel de Fisiologia ou Medicina, compartilhado com William C. Campbell e Satoshi Ōmura.',
      'Foi a primeira cidadã da República Popular da China a receber um Nobel científico.'
    ],
    books: 'Não é conhecida por livros autorais de divulgação. Sua produção é principalmente científica, em artigos e estudos sobre a artemisinina e medicamentos antimaláricos.'
  },
  {
    id: 'marie',
    name: 'Marie Curie',
    years: '1867–1934',
    field: 'Física • química',
    theme: 'rad',
    icon: '☢',
    image: 'img/marie.webp',
    themeTitle: 'Ambientação: Luminescência de Rádio & Radioatividade',
    themeDesc: 'Contraste profundo com brilho verde-radioativo inspirado na fluorescência observada no isolamento do rádio e do polônio.',
    motifs: ['Polônio & Rádio', 'Dois Prêmios Nobel', 'Radiografia Móvel'],
    short: 'Pioneira no estudo da radioatividade e vencedora de dois Prêmios Nobel.',
    bio: 'Maria Skłodowska-Curie, conhecida como Marie Curie, foi uma física e química nascida na Polônia e naturalizada francesa. Com Pierre Curie, estudou fenômenos radioativos e descobriu dois elementos. Foi a primeira mulher a receber um Nobel e a primeira pessoa laureada em duas áreas científicas distintas.',
    achievements: [
      'Recebeu o Nobel de Física de 1903, compartilhado com Pierre Curie e Henri Becquerel, por pesquisas sobre fenômenos de radiação.',
      'Em 1898, anunciou com Pierre Curie a descoberta do polônio e do rádio.',
      'Recebeu o Nobel de Química de 1911 por seus trabalhos sobre o rádio e o polônio e pelo isolamento do rádio.',
      'Durante a Primeira Guerra Mundial, promoveu unidades móveis de radiografia para apoiar o atendimento médico.'
    ],
    books: 'Entre suas obras estão Recherches sur les substances radioactives (1903), sua tese de doutorado, e Traité de radioactivité (1910), obra científica em dois volumes.'
  }
];

let selectedWomanId = null;

function renderCards() {
  const cards = document.querySelector('#cards');
  cards.innerHTML = women.map((woman) => `
    <button class="person theme-${woman.theme} ${selectedWomanId === woman.id ? 'active' : ''}" onclick="showProfile('${woman.id}')">
      <div class="symbol">${woman.icon}</div>
      <h3>${woman.name}</h3>
      <p>${woman.field}</p>
      <span class="tag">${woman.years}</span>
    </button>
  `).join('');
}

async function showProfile(id) {
  const woman = women.find((item) => item.id === id);
  if (!woman) return;

  selectedWomanId = id;
  renderCards();

  document.body.className = `theme-${woman.theme}`;
  const root = document.querySelector('#profile');

  root.innerHTML = `
    <div class="theme-banner">
      <div class="theme-banner-title">
        <div class="theme-banner-icon">${woman.icon}</div>
        <div>
          <strong>${woman.themeTitle}</strong>
          <span>${woman.themeDesc}</span>
        </div>
      </div>
      <div class="theme-motifs">
        ${woman.motifs.map((motif) => `<span class="motif-pill">${motif}</span>`).join('')}
      </div>
    </div>
    <div class="detail">
      <aside class="side">
        <img class="portrait" src="${woman.image}" alt="Retrato de ${woman.name}">
        <h3>${woman.name}</h3>
        <p>${woman.years}<br>${woman.field}</p>
        <span class="tag">${woman.short}</span>
      </aside>
      <div>
        <article class="contentbox">
          <h3>Biografia</h3>
          <p>${woman.bio}</p>
          <div class="fact">
            <strong>Feitos históricos</strong>
            <ul>${woman.achievements.map((achievement) => `<li>${achievement}</li>`).join('')}</ul>
          </div>
          <h3>Livros e escritos</h3>
          <div class="book">${woman.books}</div>
        </article>
        <div class="quizbox" id="quiz-${woman.id}">
          <div class="status-msg">Carregando perguntas...</div>
        </div>
      </div>
    </div>
  `;

  root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  await loadAndRenderQuiz(document.querySelector(`#quiz-${woman.id}`), woman.id, `Quiz: ${woman.name}`);
}

async function loadAndRenderQuiz(element, quizSlug, title) {
  try {
    const data = await QuizRepository.getQuizBySlug(quizSlug);
    const questions = data.questions || [];
    const lastAttempt = data.lastAttempt;

    if (!questions.length) {
      element.innerHTML = `<h3>${title}</h3><p class="status-msg">Nenhuma pergunta disponível para este quiz.</p>`;
      return;
    }

    const historyHtml = lastAttempt
      ? `<span class="history-badge">Última nota: ${lastAttempt.score}/${lastAttempt.total}</span>`
      : '';

    element.innerHTML = `
      <h3>${title} ${historyHtml}</h3>
      <p class="lead">Escolha uma resposta para cada pergunta e confira seu resultado.</p>
      <div class="quiz-questions">
        ${questions.map((q, index) => `
          <div class="question" data-question-id="${q.id}">
            <p>${index + 1}. ${q.prompt}</p>
            <div class="answers">
              ${q.options.map((option) => `
                <button class="answer" data-q="${q.id}" data-option="${option}">${option}</button>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
      <button class="primary check">Ver resultado</button>
      <div class="result" aria-live="polite"></div>
      <p class="notice">${
        QUIZ_CONFIG.USE_EXTERNAL_API
          ? 'Conectado ao banco de dados externo.'
          : 'Modo local ativo — estrutura pronta para integração com banco de dados.'
      }</p>
    `;

    element.querySelectorAll('.answer').forEach((button) => {
      button.onclick = () => {
        const questionId = button.dataset.q;
        element.querySelectorAll(`.answer[data-q="${questionId}"]`)
          .forEach((ans) => ans.classList.remove('selected', 'correct', 'wrong'));
        button.classList.add('selected');
      };
    });

    element.querySelector('.check').onclick = async () => {
      const answersPayload = [];
      let allAnswered = true;

      questions.forEach((q) => {
        const selected = element.querySelector(`.answer[data-q="${q.id}"].selected`);
        if (!selected) {
          allAnswered = false;
        } else {
          answersPayload.push({
            questionId: q.id,
            selectedOption: selected.dataset.option
          });
        }
      });

      const resultEl = element.querySelector('.result');
      if (!allAnswered) {
        resultEl.textContent = 'Responda todas as perguntas antes de conferir.';
        return;
      }

      resultEl.textContent = 'Processando resultado...';

      try {
        const evaluation = await QuizRepository.submitAttempt(quizSlug, answersPayload);

        evaluation.details.forEach((item) => {
          const selectedBtn = element.querySelector(`.answer[data-q="${item.questionId}"].selected`);
          if (selectedBtn) {
            selectedBtn.classList.add(item.isCorrect ? 'correct' : 'wrong');
          }
        });

        resultEl.textContent = `Você acertou ${evaluation.score} de ${evaluation.total}! ${
          evaluation.score === evaluation.total
            ? 'Excelente trabalho!'
            : 'Continue explorando para aprender mais.'
        }`;
      } catch (err) {
        resultEl.textContent = 'Não foi possível processar o resultado do quiz.';
        console.error(err);
      }
    };
  } catch (error) {
    element.innerHTML = `
      <h3>${title}</h3>
      <div class="status-msg">Erro ao carregar as perguntas do quiz.</div>
    `;
    console.error(error);
  }
}

renderCards();
loadAndRenderQuiz(document.querySelector('#mixed'), 'geral', 'Quiz geral');

// Lógica da seção Fale conosco (envio de feedback para gestão no admin.html)
const FEEDBACK_STORAGE_KEY = 'elas-ciencia-feedbacks';

function loadFeedbacks() {
  try {
    return JSON.parse(localStorage.getItem(FEEDBACK_STORAGE_KEY) || '[]');
  } catch (err) {
    console.error(err);
    return [];
  }
}

function saveFeedbacks(items) {
  localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(items));
}

function initContactSection() {
  const form = document.querySelector('#contact-form');
  const statusEl = document.querySelector('#contact-status');

  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = form.querySelector('#contact-name').value.trim();
    const email = form.querySelector('#contact-email').value.trim();
    const topic = form.querySelector('#contact-topic').value;
    const message = form.querySelector('#contact-message').value.trim();

    if (!name || !email || !message) {
      statusEl.textContent = 'Preencha nome, e-mail e mensagem antes de enviar.';
      return;
    }

    const items = loadFeedbacks();
    items.unshift({
      id: `fb-${Date.now()}`,
      name,
      email,
      topic,
      message,
      status: 'pending',
      dateLabel: new Date().toLocaleString('pt-BR')
    });
    saveFeedbacks(items);

    form.reset();
    statusEl.textContent = 'Obrigado! Seu feedback foi enviado e encaminhado para a administração.';
  });
}

initContactSection();
