/* ========================================
   B1 — CONSTRUÇÃO DE LÓGICA | CWI
   ======================================== */
/* Q1 — A MÁQUINA DE BEBIDAS
Uma máquina recebeu pedidos de bebidas.
Cada pedido possui:
{ bebida: "Suco", preco: 8, quantidade: 3 }
Calcule o valor total arrecadado com todos
os pedidos.
Retorne apenas o valor total.
======================================== */

function calcularArrecadacao(pedidos) {
  const total = pedidos.reduce((acc, p) =>
    acc + p.preco * p.quantidade
  ,0)

  return total;
}

console.log(calcularArrecadacao([
  { bebida: "Suco", preco: 8, quantidade: 3 },
  { bebida: "Água", preco: 4, quantidade: 2 },
  { bebida: "Café", preco: 6, quantidade: 4 }
]));
// 56


/* Q2 — O PLACAR DO JOGO
Dois times disputaram uma partida.
Receba os gols de cada equipe e retorne:
{
  vencedor: nome do time ou "Empate",
  diferenca: diferença de gols
======================================== */

function resultadoPartida(timeA, golsA, timeB, golsB) {
  const vencedor = golsA > golsB ? timeA
    : golsA < golsB ? timeB
    : "Empate";

  const diferenca = Math.abs(golsA - golsB);

  return {
    vencedor,
    diferenca
  };
}

console.log(resultadoPartida("Tigres", 4, "Águias", 2));
// { vencedor: "Tigres", diferenca: 2 }
console.log(resultadoPartida("Tigres", 3, "Águias", 3));
// { vencedor: "Empate", diferenca: 0 }


/* Q3 — O DETETIVE DAS PALAVRAS
Receba uma frase e conte quantas palavras
possuem pelo menos 6 caracteres.
Considere palavras separadas por espaços.
Ignore espaços extras no início e no final.
======================================== */

function contarPalavrasLongas(frase) {
  const palavras = frase.trim().split(/\s+/);
  const quantidade = palavras.filter(p => p.length >= 6).length;

  return quantidade;
}

console.log(contarPalavrasLongas("O detetive encontrou uma mensagem secreta"));   // 4


/* Q4 — A VIAGEM DE ÔNIBUS
Um ônibus percorre vários trechos.
Cada trecho possui:
{ destino: "Centro", distancia: 15 }
Calcule a distância total e identifique
o destino do trecho mais longo.
Em caso de empate, mantenha o primeiro.
Retorne:
{
  distanciaTotal: número,
  maiorTrecho: destino ou null
}
======================================== */

function analisarViagem(trechos) {
  const distanciaTotal = trechos.reduce((acc, t) =>
    acc + t.distancia
  ,0);

  const maiorTrecho = trechos.length === 0
    ? null
    : trechos.reduce((atual, proximo) =>
        atual.distancia >= proximo.distancia
          ? atual
          : proximo
      ).destino;

  return {
    distanciaTotal,
    maiorTrecho
  }
}

console.log(analisarViagem([
  { destino: "Centro", distancia: 15 },
  { destino: "Praia", distancia: 30 },
  { destino: "Montanha", distancia: 20 }
]));
// { distanciaTotal: 65, maiorTrecho: "Praia" }

console.log(analisarViagem([]));
// { distanciaTotal: 0, maiorTrecho: null }