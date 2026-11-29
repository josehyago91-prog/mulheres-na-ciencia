/**
 * quiz-service.js
 * Camada de acesso a dados (Repository Pattern) para o sistema de quizzes.
 *
 * Quando o banco de dados e a API estiverem prontos:
 * 1. Altere USE_EXTERNAL_API para true.
 * 2. Defina a URL do seu servidor em API_BASE_URL.
 * Nenhuma alteração será necessária no HTML ou na interface (script.js).
 */
const QUIZ_CONFIG = {
  USE_EXTERNAL_API: false, // Mude para true quando conectar o banco de dados
  API_BASE_URL: 'http://localhost:3000/api'
};

// Base temporária local (será substituída pelas tabelas do banco de dados)
const MOCK_QUIZ_DATABASE = {
  ada: [
    {
      id: 'ada-1',
      prompt: 'Com que máquina Ada colaborou em suas notas?',
      options: ['Máquina Analítica', 'Telescópio espacial', 'Máquina a vapor'],
      correctAnswer: 'Máquina Analítica'
    },
    {
      id: 'ada-2',
      prompt: 'O que Ada imaginou além de cálculos numéricos?',
      options: ['Máquinas manipulando símbolos, como música', 'A internet sem fio', 'Energia nuclear'],
      correctAnswer: 'Máquinas manipulando símbolos, como música'
    },
    {
      id: 'ada-3',
      prompt: 'Qual sequência matemática Ada descreveu como calcular em seu famoso algoritmo?',
      options: ['Números de Bernoulli', 'Sequência de Fibonacci', 'Números primos de Mersenne'],
      correctAnswer: 'Números de Bernoulli'
    },
    {
      id: 'ada-4',
      prompt: 'Quem foi o inventor com quem Ada colaborou no projeto do computador mecânico?',
      options: ['Charles Babbage', 'Alan Turing', 'Blaise Pascal'],
      correctAnswer: 'Charles Babbage'
    },
    {
      id: 'ada-5',
      prompt: 'Em que ano foram publicadas as notas de Ada sobre o artigo de Luigi Menabrea?',
      options: ['1843', '1912', '1789'],
      correctAnswer: '1843'
    }
  ],
  niede: [
    {
      id: 'nie-1',
      prompt: 'Em qual área científica Niède Guidon construiu sua trajetória de destaque internacional?',
      options: ['Arqueologia e pré-história', 'Astrofísica observacional', 'Engenharia genética'],
      correctAnswer: 'Arqueologia e pré-história'
    },
    {
      id: 'nie-2',
      prompt: 'Qual importante parque nacional no Piauí foi criado e reconhecido pela UNESCO graças às pesquisas lideradas por Niède Guidon?',
      options: ['Parque Nacional Serra da Capivara', 'Parque Nacional da Chapada Diamantina', 'Parque Nacional do Iguaçu'],
      correctAnswer: 'Parque Nacional Serra da Capivara'
    },
    {
      id: 'nie-3',
      prompt: 'Qual famoso sítio arqueológico escavado por sua equipe trouxe novos debates sobre a antiguidade da presença humana nas Américas?',
      options: ['Toca do Boqueirão da Pedra Furada', 'Machu Picchu', 'Sambaqui de Laguna'],
      correctAnswer: 'Toca do Boqueirão da Pedra Furada'
    },
    {
      id: 'nie-4',
      prompt: 'Qual instituição Niède Guidon fundou para integrar pesquisa científica, preservação ambiental e apoio social no Piauí?',
      options: ['Fundação Museu do Homem Americano (FUMDHAM)', 'Instituto Butantan', 'Observatório Nacional'],
      correctAnswer: 'Fundação Museu do Homem Americano (FUMDHAM)'
    },
    {
      id: 'nie-5',
      prompt: 'Que tipo de registro pré-histórico milenar é uma das marcas mais conhecidas dos sítios estudados por Niède Guidon?',
      options: ['Pinturas e gravuras rupestres', 'Manuscritos em papiro', 'Moedas de bronze romanas'],
      correctAnswer: 'Pinturas e gravuras rupestres'
    }
  ],
  tu: [
    {
      id: 'tu-1',
      prompt: 'Qual composto está associado à descoberta de Tu Youyou?',
      options: ['Artemisinina', 'Penicilina', 'Insulina'],
      correctAnswer: 'Artemisinina'
    },
    {
      id: 'tu-2',
      prompt: 'A artemisinina é usada principalmente contra qual doença?',
      options: ['Malária', 'Tuberculose', 'Diabetes'],
      correctAnswer: 'Malária'
    },
    {
      id: 'tu-3',
      prompt: 'De qual planta a equipe de Tu Youyou isolou a artemisinina?',
      options: ['Artemisia annua (qinghao)', 'Papaver somniferum', 'Cinchona officinalis'],
      correctAnswer: 'Artemisia annua (qinghao)'
    },
    {
      id: 'tu-4',
      prompt: 'Em que ano Tu Youyou recebeu o Prêmio Nobel de Fisiologia ou Medicina?',
      options: ['2015', '1998', '2005'],
      correctAnswer: '2015'
    },
    {
      id: 'tu-5',
      prompt: 'Qual marco histórico Tu Youyou alcançou ao ganhar o Prêmio Nobel?',
      options: [
        'Primeira cidadã da República Popular da China a receber um Nobel científico',
        'Primeira mulher a ganhar dois Prêmios Nobel',
        'Pessoa mais jovem a receber o Nobel de Medicina'
      ],
      correctAnswer: 'Primeira cidadã da República Popular da China a receber um Nobel científico'
    }
  ],
  marie: [
    {
      id: 'mar-1',
      prompt: 'Quais elementos Marie e Pierre Curie anunciaram em 1898?',
      options: ['Polônio e rádio', 'Hélio e neônio', 'Urânio e carbono'],
      correctAnswer: 'Polônio e rádio'
    },
    {
      id: 'mar-2',
      prompt: 'Em quais áreas Marie Curie recebeu o Nobel?',
      options: ['Física e Química', 'Medicina e Literatura', 'Química e Paz'],
      correctAnswer: 'Física e Química'
    },
    {
      id: 'mar-3',
      prompt: 'Qual era o país de nascimento de Marie Curie?',
      options: ['Polônia', 'França', 'Alemanha'],
      correctAnswer: 'Polônia'
    },
    {
      id: 'mar-4',
      prompt: 'Como Marie Curie contribuiu para o atendimento médico durante a Primeira Guerra Mundial?',
      options: ['Promoveu unidades móveis de radiografia', 'Desenvolveu vacinas contra infecções', 'Inventou o estetoscópio eletrônico'],
      correctAnswer: 'Promoveu unidades móveis de radiografia'
    },
    {
      id: 'mar-5',
      prompt: 'Qual foi o título da tese de doutorado publicada por Marie Curie em 1903?',
      options: ['Recherches sur les substances radioactives', 'Traité de radioactivité', 'On the Origin of Radiation'],
      correctAnswer: 'Recherches sur les substances radioactives'
    }
  ]
};

const QuizRepository = {
  /**
   * Busca as perguntas de um quiz pelo slug ('ada', 'niede', 'tu', 'marie' ou 'geral').
   * Contrato de retorno esperado da API:
   * { slug: string, questions: Array<{ id, prompt, options }>, lastAttempt: { score, total } | null }
   */
  async getQuizBySlug(slug) {
    if (QUIZ_CONFIG.USE_EXTERNAL_API) {
      const response = await fetch(`${QUIZ_CONFIG.API_BASE_URL}/quizzes/${slug}`);
      if (!response.ok) throw new Error('Erro ao buscar perguntas do banco de dados.');
      return await response.json();
    }

    // Simulação assíncrona local (enquanto o banco de dados não está conectado)
    const rawQuestions = slug === 'geral'
      ? Object.values(MOCK_QUIZ_DATABASE).map((list) => list[0])
      : (MOCK_QUIZ_DATABASE[slug] || []);

    // Remove correctAnswer no retorno para simular o comportamento seguro de uma API real
    const questions = rawQuestions.map(({ id, prompt, options }) => ({
      id,
      prompt,
      options
    }));

    const localScores = JSON.parse(localStorage.getItem('elas-ciencia-scores') || '{}');
    const lastAttempt = localScores[slug] || null;

    return {
      slug,
      questions,
      lastAttempt
    };
  },

  /**
   * Envia as respostas do usuário para correção e persistência.
   * Payload enviado: { quizSlug: string, answers: Array<{ questionId, selectedOption }> }
   * Contrato de retorno esperado: { attemptId, score, total, details: Array<{ questionId, isCorrect }> }
   */
  async submitAttempt(quizSlug, answers) {
    if (QUIZ_CONFIG.USE_EXTERNAL_API) {
      const response = await fetch(`${QUIZ_CONFIG.API_BASE_URL}/attempts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quizSlug, answers })
      });
      if (!response.ok) throw new Error('Erro ao salvar tentativa no banco de dados.');
      return await response.json();
    }

    // Correção e salvamento local temporário (até ativar o banco de dados)
    const allQuestions = Object.values(MOCK_QUIZ_DATABASE).flat();
    const answerMap = new Map(allQuestions.map((q) => [q.id, q.correctAnswer]));

    let score = 0;
    const details = answers.map((ans) => {
      const isCorrect = answerMap.get(ans.questionId) === ans.selectedOption;
      if (isCorrect) score += 1;
      return {
        questionId: ans.questionId,
        isCorrect
      };
    });

    const total = answers.length;
    const localScores = JSON.parse(localStorage.getItem('elas-ciencia-scores') || '{}');
    localScores[quizSlug] = {
      score,
      total,
      date: new Date().toISOString()
    };
    localStorage.setItem('elas-ciencia-scores', JSON.stringify(localScores));

    return {
      attemptId: `local-${Date.now()}`,
      score,
      total,
      details
    };
  }
};
