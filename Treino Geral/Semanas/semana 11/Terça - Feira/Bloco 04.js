/* ========================================
   B4 — SIMULAÇÃO PRÁTICA
   Q1 — A MÁQUINA DE GARRINHAS
   Uma máquina de jogos entrega uma quantidade de
   fichas conforme o resultado obtido:
   - "OURO": 10 fichas
   - "PRATA": 5 fichas
   - "BRONZE": 2 fichas
   Ela recebe um array com os resultados de várias
   jogadas e deve retornar o total de fichas conquistadas.
   Resultados desconhecidos devem valer 0.
*/

function distribuirFichas(resultados) {
  let pontuacao = 0;

  for (let resultado of resultados) {
    let colocacao = resultado.toUpperCase();

    if (colocacao === "OURO") {
      pontuacao += 10;
    } else if (colocacao === "PRATA") {
      pontuacao += 5;
    } else if (colocacao === "BRONZE") {
      pontuacao += 2;
    }
  }

  return pontuacao;
}

console.log(distribuirFichas(["OURO", "PRATA", "BRONZE"]));         // 17
console.log(distribuirFichas(["OURO", "OURO"]));                    // 20
console.log(distribuirFichas(["PRATA", "ERRO"]));                   // 5

/* ========================================
   Q2 — A DISPUTA DOS ELEVADORES
   Dois elevadores estão transportando pessoas.
   Cada array representa a quantidade de pessoas
   transportadas em cada viagem.
   A função deve:
   - Somar as pessoas transportadas por cada elevador.
   - Identificar qual transportou mais pessoas.
   - Retornar "Elevador A", "Elevador B" ou "Empate".
   Retorne também o total de pessoas de cada elevador
   em um objeto com as propriedades:
   totalA, totalB e vencedor.
*/

function compararElevadores(elevadorA, elevadorB) {
  const totalA = elevadorA.reduce((acc, c) => acc + c ,0);
  const totalB = elevadorB.reduce((acc, c) => acc + c ,0);
  const vencedor = totalA > totalB ? "Elevador A" 
     : totalB > totalA ? "Elevador B" : "Empate";

  return {
    totalA,
    totalB,
    vencedor
  };
}

console.log(compararElevadores([4, 3, 5], [2, 6, 3]));
// { totalA: 12, totalB: 11, vencedor: "Elevador A" }
console.log(compararElevadores([5, 5], [4, 6]));
// { totalA: 10, totalB: 10, vencedor: "Empate" }

/* ========================================
   Q3 — O DESAFIO DA ILHA
   Um explorador encontrou uma sequência de pedras
   com números escritos nelas.
   Ele só pode atravessar as pedras que possuem
   números pares.
   A função deve:
   - Contar quantas pedras possuem números pares.
   - Somar os valores dessas pedras.
   - Retornar um objeto com as propriedades:
   quantidade e soma.
*/

function atravessarIlha(pedras) {
  const quantidade = pedras.filter(p => p % 2 === 0);

  const soma = quantidade.reduce((acc, p) => acc + p ,0);

  return {
    quantidade: quantidade.length,
    soma
  };
}

console.log(atravessarIlha([2, 5, 8, 3, 10]));          // { quantidade: 3, soma: 20 }
console.log(atravessarIlha([1, 3, 5, 7]));              // { quantidade: 0, soma: 0 }
console.log(atravessarIlha([4, 4, 6]));                 // { quantidade: 3, soma: 14 }