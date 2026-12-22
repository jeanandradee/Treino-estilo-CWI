/* ========================================
   B5 — A GRANDE FINAL
   ========================================
   Uma competição recebeu vários participantes.
   Cada participante possui:
   {
     nome: "Ana",
     provas: [8, 10, 7]
   }
   REGRAS:
   - Some os pontos de todas as provas de cada participante.
   - Só participa da classificação quem tiver
     pelo menos 25 pontos.
   - Ordene os classificados da maior pontuação
     para a menor.
   - Em caso de empate, preserve a ordem de entrada.
   - O campeão será o primeiro colocado.
   - Se ninguém atingir 25 pontos, o campeão será
     "Sem campeão".
   RETORNE:
   {
     campeao: "Nome",
     classificados: [
       { nome: "Nome", total: 30 }
     ],
     totalParticipantes: 4
   }
======================================== */

function resultadoFinal(participantes) {
  let campeao = "Sem campeão";
  let pontuacaoCampeao = 0;
  let classificados = [];
  const totalParticipantes = participantes.length;

  for (let { nome, provas } of participantes) {
    let total = provas.reduce((acc, p) => acc + p ,0);

    if (total >= 25) {
      classificados.push({ nome, total});

      if (campeao === "Sem campeão" || total > pontuacaoCampeao) {
        pontuacaoCampeao = total;
        campeao = nome;
      }
    }
  }

  classificados.sort((a, b) => b.total - a.total);

  return{
    campeao,
    classificados,
    totalParticipantes
  }
}

console.log(resultadoFinal([
  { nome: "Ana", provas: [8, 10, 7] },
  { nome: "Beto", provas: [10, 10, 10] },
  { nome: "Caio", provas: [5, 8, 6] },
  { nome: "Duda", provas: [9, 9, 9] }
]));
// {
//   campeao: "Beto",
//   classificados: [
//     { nome: "Beto", total: 30 },
//     { nome: "Ana", total: 25 },
//     { nome: "Duda", total: 27 }
//   ],
//   totalParticipantes: 4
// }

/* TESTE 2 — EMPATE */

console.log(resultadoFinal([
  { nome: "Ravi", provas: [10, 10, 5] },
  { nome: "Lia", provas: [15, 5, 5] },
  { nome: "Noah", provas: [8, 8, 8] }
]));
// {
//   campeao: "Ravi",
//   classificados: [
//     { nome: "Ravi", total: 25 },
//     { nome: "Lia", total: 25 }
//   ],
//   totalParticipantes: 3
// }

/* TESTE 3 — NINGUÉM CLASSIFICADO */

console.log(resultadoFinal([
  { nome: "Eva", provas: [5, 5, 5] },
  { nome: "Leo", provas: [8, 7, 5] }
]));
// {
//   campeao: "Sem campeão",
//   classificados: [],
//   totalParticipantes: 2
// }