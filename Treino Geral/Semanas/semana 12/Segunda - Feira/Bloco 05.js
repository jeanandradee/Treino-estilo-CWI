
/* ========================================
   B5 — DESAFIO FINAL INTEGRADO | CWI
   ========================================

   O TORNEIO DOS EXPLORADORES

   Uma competição reuniu vários exploradores.
   Cada participante possui:

   {
     nome: "Lia",
     equipe: "Águias",
     missoes: [
       {
         nome: "Encontrar a chave",
         pontos: 100,
         concluida: true
       },
       {
         nome: "Resgatar o mapa",
         pontos: 80,
         concluida: false
       }
     ]
   }

   A função recebe um array de participantes.

   REGRAS:

   1. Considere somente as missões concluídas
      para calcular a pontuação de cada participante.

   2. Cada missão concluída soma seus pontos
      à pontuação do participante.

   3. O campeão será o participante com maior
      pontuação total.

   4. Em caso de empate na pontuação, vence quem
      concluiu mais missões.

   5. Se ainda houver empate, mantenha o primeiro
      participante do array.

   6. Calcule também quantos participantes pertencem
      a cada equipe, sem repetir equipes.

   7. Identifique a equipe com mais participantes.
      Em caso de empate, mantenha a primeira equipe
      encontrada.

   8. Se não houver participantes, retorne:
      {
        campeao: null,
        pontuacao: 0,
        missoesConcluidas: 0,
        equipeDestaque: null,
        participantesPorEquipe: {}
      }

   RETORNO:

   {
     campeao: nome ou null,
     pontuacao: número,
     missoesConcluidas: número,
     equipeDestaque: nome ou null,
     participantesPorEquipe: objeto
   }
*/

function resultadoTorneio(participantes) {

  if (participantes.length === 0) {
    return {
      campeao: null,
      pontuacao: 0,
      missoesConcluidas: 0,
      equipeDestaque: null,
      participantesPorEquipe: {}
    };
  }

  let campeao = null;
  let maiorPontuacao = -1;
  let maiorQuantidadeMissoes = -1;
  let participantesPorEquipe = {};
  let equipeDestaque = null;
  let maiorEquipe = 0;

  for (let { nome, equipe, missoes } of participantes) {

    let pontuacaoAtual = 0;
    let missoesConcluidas = 0;

    for (let { pontos, concluida } of missoes) {

      if (concluida === true) {
        pontuacaoAtual += pontos;
        missoesConcluidas++;
      }
    }

    if (
      pontuacaoAtual > maiorPontuacao ||
      (
        pontuacaoAtual === maiorPontuacao &&
        missoesConcluidas > maiorQuantidadeMissoes
      )
    ) {
      maiorPontuacao = pontuacaoAtual;
      maiorQuantidadeMissoes = missoesConcluidas;
      campeao = nome;
    }

    if (participantesPorEquipe[equipe]) {
      participantesPorEquipe[equipe]++;
    } else {
      participantesPorEquipe[equipe] = 1;
    }

    if (participantesPorEquipe[equipe] > maiorEquipe) {
      maiorEquipe = participantesPorEquipe[equipe];
      equipeDestaque = equipe;
    }
  }

  return {
    campeao,
    pontuacao: maiorPontuacao,
    missoesConcluidas: maiorQuantidadeMissoes,
    equipeDestaque,
    participantesPorEquipe
  };
}


// TESTE 1
console.log(resultadoTorneio([
  {
    nome: "Lia",
    equipe: "Águias",
    missoes: [
      { nome: "Encontrar a chave", pontos: 100, concluida: true },
      { nome: "Resgatar o mapa", pontos: 80, concluida: false },
      { nome: "Abrir o portal", pontos: 120, concluida: true }
    ]
  },
  {
    nome: "Ravi",
    equipe: "Falcões",
    missoes: [
      { nome: "Encontrar a ponte", pontos: 100, concluida: true },
      { nome: "Salvar a equipe", pontos: 150, concluida: true }
    ]
  },
  {
    nome: "Noah",
    equipe: "Águias",
    missoes: [
      { nome: "Encontrar o tesouro", pontos: 200, concluida: true },
      { nome: "Voltar ao acampamento", pontos: 50, concluida: false }
    ]
  },
  {
    nome: "Bia",
    equipe: "Falcões",
    missoes: [
      { nome: "Explorar a caverna", pontos: 90, concluida: true }
    ]
  },
  {
    nome: "Caio",
    equipe: "Lobos",
    missoes: [
      { nome: "Encontrar a saída", pontos: 200, concluida: true }
    ]
  }
]));

/*
Resultado:

{
  campeao: "Lia",
  pontuacao: 220,
  missoesConcluidas: 2,
  equipeDestaque: "Águias",
  participantesPorEquipe: {
    "Águias": 2,
    "Falcões": 2,
    "Lobos": 1
  }
}
*/


console.log(resultadoTorneio([]));

/*
{
  campeao: null,
  pontuacao: 0,
  missoesConcluidas: 0,
  equipeDestaque: null,
  participantesPorEquipe: {}
}
*/
