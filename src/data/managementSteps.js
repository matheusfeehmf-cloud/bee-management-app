export const managementSteps = [
  {
    id: 1,
    name: "Criação de Ninho Base",
    range: [1, 60],
    description: "Fase inicial de estabelecimento da colônia. Foco em garantir que a rainha tenha espaço e recursos para iniciar a postura.",
    tasks: [
      "Fornecer alimentação estimulante (Xarope 1:1) a cada 3 dias.",
      "Introduzir quadros com cera alveolada nova.",
      "Verificar presença da rainha e padrão de postura.",
      "Monitorar entrada de pólen natural."
    ],
    color: "rgba(255, 193, 7, 0.2)"
  },
  {
    id: 2,
    name: "Expansão e Fortalecimento",
    range: [61, 120],
    description: "Crescimento acelerado da população. Preparação da estrutura física da colmeia para a grande coleta.",
    tasks: [
      "Adicionar melgueiras conforme a necessidade.",
      "Realizar divisórias de enxames se houver sinais de enxameação.",
      "Trocar quadros velhos ou irregulares.",
      "Manter alimentação se o fluxo de néctar for baixo."
    ],
    color: "rgba(76, 175, 80, 0.2)"
  },
  {
    id: 3,
    name: "Pré-Safra",
    range: [121, 150],
    description: "Ajustes finais. A colmeia deve estar em seu pico populacional para aproveitar a florada.",
    tasks: [
      "Suspender alimentação artificial 15-20 dias antes da florada.",
      "Limpeza do apiário e revisão de suportes.",
      "Verificar sanidade (controle de Varroa).",
      "Garantir disponibilidade de água limpa próxima."
    ],
    color: "rgba(33, 150, 243, 0.2)"
  },
  {
    id: 4,
    name: "Safra (Colheita de Mel)",
    range: [151, 240],
    description: "Período de maior fluxo de néctar. Trabalho intenso de coleta e processamento pelas abelhas.",
    tasks: [
      "Monitorar o preenchimento das melgueiras.",
      "Adicionar melgueiras vazias sobre as cheias.",
      "Evitar abrir o ninho para não perturbar o fluxo.",
      "Preparar equipamentos de colheita e centrífuga."
    ],
    color: "rgba(255, 87, 34, 0.2)"
  },
  {
    id: 5,
    name: "Pós-Safra e Divisória",
    range: [241, 300],
    description: "Redução de atividades. Momento de reorganizar o apiário e preparar novas colônias.",
    tasks: [
      "Realizar a colheita final do excedente.",
      "Remover melgueiras vazias para reduzir o espaço.",
      "Fazer novos núcleos/divisórias se houver reservas.",
      "Avaliar o desempenho das rainhas e substituir se necessário."
    ],
    color: "rgba(156, 39, 176, 0.2)"
  },
  {
    id: 6,
    name: "Inverno / Manutenção",
    range: [301, 365],
    description: "Fase de conservação. Garantir a sobrevivência da colônia até a próxima primavera.",
    tasks: [
      "Fornecer alimentação de subsistência (Cândi ou Xarope denso 2:1).",
      "Reduzir o alvado para manter o calor e evitar pilhagem.",
      "Evitar abrir a colmeia em dias frios.",
      "Verificar proteção contra umidade e ventos fortes."
    ],
    color: "rgba(96, 125, 139, 0.2)"
  }
];
