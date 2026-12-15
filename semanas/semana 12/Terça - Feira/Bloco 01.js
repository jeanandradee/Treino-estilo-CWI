/* ========================================
   B1 — INTERPRETAÇÃO E LÓGICA | CWI
   ========================================
   Q1 — A ESTAÇÃO ESPACIAL
   Uma estação espacial está monitorando o consumo
   de energia de três setores.
   Cada setor registra seu consumo em diferentes
   momentos do dia:
   {
     setor: "Laboratório",
     consumo: [40, 55, 30]
   }
   A central precisa gerar um relatório para decidir
   onde economizar energia.
   REGRAS:
   - Calcule o consumo total de cada setor.
   - Identifique o setor que mais consumiu energia.
   - Descubra o consumo médio geral, considerando
     todas as medições de todos os setores.
   - Em caso de empate no consumo total, mantenha
     o primeiro setor.
   Retorne:
   {
     setorMaiorConsumo: nome ou null,
     consumoTotal: número,
     mediaGeral: número
   }
   Se não houver setores ou medições, trate
   os resultados de maneira adequada.
*/

function analisarEstacao(setores) {
  let setorMaiorConsumo = null;
  let maiorConsumo = 0;
  let consumoTotal = 0;
  let contador = 0;

  for (let { setor, consumo } of setores) {
    let consumoAtual = 0;

    for (let c of consumo) {
      consumoAtual += c;
      contador++;
    }

    if (setorMaiorConsumo === null || consumoAtual > maiorConsumo) {
      maiorConsumo = consumoAtual;
      setorMaiorConsumo = setor;
    }

    consumoTotal += consumoAtual;
  }

  let mediaGeral = contador > 0 ? consumoTotal / contador : 0;

  return {
    setorMaiorConsumo,
    consumoTotal,
    mediaGeral
  };
}

console.log(analisarEstacao([
  { setor: "Laboratório", consumo: [40, 55, 30] },
  { setor: "Comunicação", consumo: [80, 70] },
  { setor: "Propulsão", consumo: [60, 50, 40] }
]));
// {
//   setorMaiorConsumo: "Comunicação",
//   consumoTotal: 375,
//   mediaGeral: 53.75
// }


/* ========================================
   Q2 — O MISTÉRIO DO MUSEU
   Um museu percebeu que algumas peças desapareceram
   durante uma exposição.
   Os funcionários registraram os objetos encontrados
   em cada sala:
   {
     sala: "Sala A",
     objetos: ["Estátua", "Moeda", "Quadro"]
   }
   A equipe de investigação precisa descobrir
   quantos objetos diferentes foram registrados
   e quais salas tiveram mais objetos encontrados.
   REGRAS:
   - Monte uma lista com todos os objetos diferentes.
   - Não considere duplicações, mesmo que a escrita
     tenha diferenças entre maiúsculas e minúsculas.
   - Preserve a primeira escrita encontrada.
   - Identifique a sala com maior quantidade de
     objetos diferentes dentro dela.
   - Em caso de empate, mantenha a primeira sala.
   Retorne:
   {
     objetosUnicos: array,
     quantidadeObjetos: número,
     salaDestaque: nome ou null
   }
*/

function investigarMuseu(salas) {
  let objetosUnicos = [];
  let objetosVerificados = new Set();

  let salaDestaque = null;
  let maiorQuantidade = 0;

  for (let { sala, objetos } of salas) {
    let quantidadeAtual = 0;

    for (let objeto of objetos) {
      let objetoNormalizado = objeto.toLowerCase();

      if (!objetosVerificados.has(objetoNormalizado)) {
        objetosVerificados.add(objetoNormalizado);
        objetosUnicos.push(objeto);
      }

      if (!objetos.slice(0, objetos.indexOf(objeto)).some(
        item => item.toLowerCase() === objetoNormalizado
      )) {
        quantidadeAtual++;
      }
    }

    if (salaDestaque === null || quantidadeAtual > maiorQuantidade) {
      maiorQuantidade = quantidadeAtual;
      salaDestaque = sala;
    }
  }

  return {
    objetosUnicos,
    quantidadeObjetos: objetosUnicos.length,
    salaDestaque
  };
}

console.log(investigarMuseu([
  {
    sala: "Sala A",
    objetos: ["Estátua", "Moeda", "Quadro"]
  },
  {
    sala: "Sala B",
    objetos: ["moeda", "Relógio"]
  },
  {
    sala: "Sala C",
    objetos: ["Vaso", "Quadro", "Livro", "Mapa"]
  }
]));
// {
//   objetosUnicos: [
//     "Estátua", "Moeda", "Quadro",
//     "Relógio", "Vaso", "Livro", "Mapa"
//   ],
//   quantidadeObjetos: 7,
//   salaDestaque: "Sala C"
// }


/* ========================================
   Q3 — A FINAL DO CAMPEONATO
   Quatro equipes participaram de uma competição.
   Cada equipe recebeu pontos em diferentes provas:
   {
     equipe: "Tigres",
     provas: [
       { nome: "Corrida", pontos: 20 },
       { nome: "Memória", pontos: 15 }
     ]
   }
   A organização precisa definir a classificação.
   REGRAS:
   - Calcule a pontuação total de cada equipe.
   - A equipe com maior pontuação vence.
   - Em caso de empate, vence a equipe que obteve
     a maior pontuação em uma única prova.
   - Se ainda houver empate, mantenha a primeira.
   - Retorne também a classificação de todas as equipes,
     da maior pontuação total para a menor.
   Retorne:
   {
     campea: nome ou null,
     pontuacaoCampea: número,
     classificacao: array de objetos contendo:
       { equipe, pontos }
   }
*/

function classificarCampeonato(equipes) {
  let objetosUnicos = [];
  let objetosVerificados = new Set();

  let salaDestaque = null;
  let maiorQuantidade = 0;

  for (let { sala, objetos } of salas) {
    let objetosDaSala = new Set();

    for (let objeto of objetos) {
      let nome = objeto.toLowerCase();

      if (!objetosVerificados.has(nome)) {
        objetosVerificados.add(nome);
        objetosUnicos.push(objeto);
      }

      objetosDaSala.add(nome);
    }

    if (salaDestaque === null || objetosDaSala.size > maiorQuantidade) {
      maiorQuantidade = objetosDaSala.size;
      salaDestaque = sala;
    }
  }

  return {
    objetosUnicos,
    quantidadeObjetos: objetosUnicos.length,
    salaDestaque
  };
}

console.log(classificarCampeonato([
  {
    equipe: "Tigres",
    provas: [
      { nome: "Corrida", pontos: 20 },
      { nome: "Memória", pontos: 15 }
    ]
  },
  {
    equipe: "Águias",
    provas: [
      { nome: "Corrida", pontos: 25 },
      { nome: "Memória", pontos: 10 }
    ]
  },
  {
    equipe: "Lobos",
    provas: [
      { nome: "Corrida", pontos: 18 },
      { nome: "Memória", pontos: 12 }
    ]
  },
  {
    equipe: "Falcões",
    provas: [
      { nome: "Corrida", pontos: 10 },
      { nome: "Memória", pontos: 15 }
    ]
  }
]));
// {
//   campea: "Tigres",
//   pontuacaoCampea: 35,
//   classificacao: [
//     { equipe: "Tigres", pontos: 35 },
//     { equipe: "Águias", pontos: 35 },
//     { equipe: "Lobos", pontos: 30 },
//     { equipe: "Falcões", pontos: 25 }
//   ]
// }