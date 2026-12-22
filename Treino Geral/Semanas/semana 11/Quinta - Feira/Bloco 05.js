/* ========================================
   B5 — O TORNEIO DOS INVENTORES
   ========================================
   Um torneio recebeu uma lista de participantes.
   Cada participante possui:
   {
     nome: "Lia",
     projetos: [
       { nome: "Robô", pontos: 10 },
       { nome: "Drone", pontos: 8 },
       { nome: "Satélite", pontos: 9 }
     ]
   }
   SUA MISSÃO:
   1. Calcule a pontuação total de cada participante.
   2. Cada projeto vale pontos, e todos devem
      ser considerados na soma.
   3. Será classificado quem alcançar pelo menos
      25 pontos.
   4. Ordene os classificados da maior para a
      menor pontuação.
   5. Em caso de empate, preserve a ordem original.
   6. Identifique o campeão.
   7. Retorne também a quantidade de participantes
      que disputaram o torneio.
   RETORNO ESPERADO:
   {
     campeao: "nome" ou "Sem campeão",
     classificados: [
       { nome: "Lia", total: 27 }
     ],
     totalParticipantes: 4
   }
   Se ninguém for classificado:
   - campeao: "Sem campeão"
   - classificados: []
   - totalParticipantes: quantidade recebida
======================================== */

function resultadoTorneio(participantes) {
  let campeao = "Sem campeão";
  let maiorPontuacao = 0;
  let classificados = [];

  const totalParticipantes = participantes.length;

  for (let { nome, projetos } of participantes) {
    const total = projetos.reduce((acc, p) => acc + p.pontos, 0);

    if (total >= 25) {
      classificados.push({ nome, total });

      if (total > maiorPontuacao) {
        maiorPontuacao = total;
        campeao = nome;
      }
    }
  }

  classificados.sort((a, b) => b.total - a.total);

  return {
    campeao,
    classificados,
    totalParticipantes
  };
}

console.log(resultadoTorneio([
  {
    nome: "Lia",
    projetos: [
      { nome: "Robô", pontos: 10 },
      { nome: "Drone", pontos: 8 },
      { nome: "Satélite", pontos: 9 }
    ]
  },
  {
    nome: "Ravi",
    projetos: [
      { nome: "Carro", pontos: 10 },
      { nome: "Foguete", pontos: 10 },
      { nome: "Motor", pontos: 10 }
    ]
  },
  {
    nome: "Noah",
    projetos: [
      { nome: "Ponte", pontos: 7 },
      { nome: "Torre", pontos: 8 },
      { nome: "Casa", pontos: 6 }
    ]
  },
  {
    nome: "Duda",
    projetos: [
      { nome: "App", pontos: 9 },
      { nome: "Jogo", pontos: 9 },
      { nome: "Site", pontos: 9 }
    ]
  }
]));
// {
//   campeao: "Ravi",
//   classificados: [
//     { nome: "Ravi", total: 30 },
//     { nome: "Lia", total: 27 },
//     { nome: "Duda", total: 27 }
//   ],
//   totalParticipantes: 4
// }


console.log(resultadoTorneio([
  {
    nome: "Eva",
    projetos: [
      { nome: "Projeto A", pontos: 8 },
      { nome: "Projeto B", pontos: 7 }
    ]
  },
  {
    nome: "Leo",
    projetos: [
      { nome: "Projeto C", pontos: 10 },
      { nome: "Projeto D", pontos: 10 }
    ]
  }
]));
// {
//   campeao: "Sem campeão",
//   classificados: [],
//   totalParticipantes: 2
// }


console.log(resultadoTorneio([]));
// {
//   campeao: "Sem campeão",
//   classificados: [],
//   totalParticipantes: 0
// }