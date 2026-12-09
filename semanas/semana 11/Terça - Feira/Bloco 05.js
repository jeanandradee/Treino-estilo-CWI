/* ========================================
   B5 — DESAFIO FINAL | CWI
   Q1 — A CENTRAL DE COMPETIÇÃO
   Uma competição possui vários participantes.
   Cada participante realizou três provas.
   Você recebe um array de objetos neste formato:
   {
   nome: "Luna",
   provas: [8, 10, 7]
   }
   A central precisa gerar o resultado final da competição.
   REGRAS:
   1. Cada participante recebe como pontuação
      a soma dos resultados das três provas.
   2. Participantes com pontuação maior ou igual
      a 20 estão classificados.
   3. A classificação deve ser organizada da
      maior pontuação para a menor.
   4. Se dois participantes tiverem a mesma
      pontuação, mantenha a ordem em que aparecem
      no array original.
   5. O primeiro colocado será o campeão.
   6. Se ninguém atingir 20 pontos, não haverá
      campeão. Retorne "Sem campeão".
   A função deve retornar um objeto com:
   - campeao: nome do campeão ou "Sem campeão".
   - classificados: array de objetos contendo
      nome e pontuacao, ordenados pela pontuação.
   - totalParticipantes: quantidade de participantes.
======================================== */

function resultadoCompeticao(participantes) {
  let campeao = "Sem campeão";
  let classificados = [];
  const totalParticipantes = participantes.length;

  for (let { nome, provas } of participantes) {
    let pontuacao = provas.reduce((acc, p) => acc + p ,0);

    if (pontuacao >= 20) {
      classificados.push({nome, pontuacao});
    }
  }

  classificados.sort((a, b) => b.pontuacao - a.pontuacao);
  classificados.length > 0 
    ? campeao = classificados[0].nome 
    : campeao = "Sem campeão";

  return {
    campeao,
    classificados,
    totalParticipantes
  }
}

console.log(resultadoCompeticao([ { nome: "Luna", provas: [8, 10, 7] }, { nome: "Caio", provas: [10, 10, 10] },
{ nome: "Bia", provas: [9, 8, 7] }, { nome: "Davi", provas: [10, 9, 8] }, { nome: "Nina", provas: [5, 6, 7] } ]));
/* Resultado esperado: { campeao: "Caio", classificados: [ { nome: "Caio", pontuacao: 30 },
{ nome: "Davi", pontuacao: 27 }, { nome: "Luna", pontuacao: 25 }, { nome: "Bia", pontuacao: 24 } ],
totalParticipantes: 5 }
*/

console.log(resultadoCompeticao([ { nome: "Rafa", provas: [10, 5, 4] }, { nome: "Maya", provas: [8, 7, 5] } ]));
// Resultado esperado: { campeao: "Sem campeão", classificados: [], totalParticipantes: 2 }

console.log(resultadoCompeticao([]));
// Resultado esperado: { campeao: "Sem campeão", classificados: [], totalParticipantes: 0 }


console.log(resultadoCompeticao([ { nome: "Leo", provas: [10, 10, 5] },
{ nome: "Eva", provas: [10, 10, 5] }, { nome: "Noah", provas: [9, 9, 9] } ]));
// Resultado esperado: campeao: "Noah", classificados: [ { nome: "Noah", pontuacao: 27 },
// { nome: "Leo", pontuacao: 25 }, { nome: "Eva", pontuacao: 25 } ], totalParticipantes: 3