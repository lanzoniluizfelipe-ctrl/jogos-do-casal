const INITIAL_DATA = {
  participants: [
    { id: "p1", name: "Kailainy", nickname: "Kai", color: "#E60050", order: 1, preferences: { anal: true, oral: true, orgasms: true, videos: true, sexo: true, submissao: true, dominacao: true, gozadas: true, leve: true, quente: true, dificil: true, extremo: true } },
    { id: "p2", name: "Luizfelipe", nickname: "Luiz", color: "#C90048", order: 2, preferences: { anal: true, oral: true, orgasms: true, videos: true, sexo: true, submissao: true, dominacao: true, gozadas: true, leve: true, quente: true, dificil: true, extremo: true } }
  ],
  categories: [
    { id: "cat-leve", name: "Leve", description: "Perguntas leves sobre relacionamento e desafios básicos e carinhosos.", icon: "💕", color: "#C6A6B5", active: true, order: 1 },
    { id: "cat-quente", name: "Quente", description: "Romance, flerte, cumplicidade e intimidade emocional com toques picantes.", icon: "🔥", color: "#E60050", active: true, order: 2 },
    { id: "cat-dificil", name: "Difícil", description: "Perguntas profundas, situações eróticas e desafios mais ousados.", icon: "🌶️", color: "#C90048", active: true, order: 3 },
    { id: "cat-extremo", name: "Extremo", description: "Desafios elaborados e perguntas que exploram os limites de cada um.", icon: "💀", color: "#590027", active: true, order: 4 },
    { id: "cat-personalizados", name: "Personalizados", description: "Atividades e perguntas criadas pelo casal.", icon: "✨", color: "#FFFFFF", active: true, order: 5 }
  ],
  questions: [],
  challenges: [],
  settings: {
    appName: "Amor com Putaria",
    soundsEnabled: true,
    animationsEnabled: true,
    theme: "dark-wine",
    currentCategory: "extremo",
    currentDifficulty: "extremo",
    sessionUsedIds: [],
    lastParticipantId: null,
    sortMode: "mixed"
  },
  favorites: [],
  history: [],
  sessions: []
};
