/* ========================================
   B1 — AQUECIMENTO PRÁTICO | CWI
   ========================================
   Q1 — A COZINHA DA NAVE
   Uma nave espacial recebeu pedidos de comida.
   Cada pedido possui:
   { prato: "Pizza", quantidade: 2, preco: 15 }
   REGRAS:
   - Calcule o valor de cada pedido.
   - Some o valor de todos os pedidos.
   - Retorne a quantidade total de itens
     e o valor total da compra.
   RETORNO:
   { itens: 3, total: 45 }
======================================== */

function calcularPedido(pedidos) {
  const itens = pedidos.reduce((acc, p) => acc + p.quantidade ,0);
  const total = pedidos.reduce((acc, p) => acc + p.quantidade * p.preco ,0);

  return {
    itens,
    total
  };
}

console.log(calcularPedido([ { prato: "Pizza", quantidade: 2, preco: 15 },
 { prato: "Suco", quantidade: 1, preco: 15 } ]));
// { itens: 3, total: 45 }

console.log(calcularPedido([]));
// { itens: 0, total: 0 }


/* ========================================
   Q2 — O JOGO DAS PORTAS
   Um jogador precisa atravessar uma sequência
   de portas. Cada porta possui um estado:
   "ABERTA" ou "FECHADA".
   REGRAS:
   - Conte quantas portas estão abertas.
   - Conte quantas estão fechadas.
   - Retorne as duas quantidades em um objeto.
======================================== */

function contarPortas(portas) {
  const abertas = portas.filter(p => p === "ABERTA").length;
  const fechadas = portas.filter(p => p === "FECHADA").length;

  return {
    abertas,
    fechadas
  };
}

console.log(contarPortas([ "ABERTA", "FECHADA", "ABERTA", "ABERTA" ]));
// { abertas: 3, fechadas: 1 }

console.log(contarPortas([ "FECHADA", "FECHADA" ]));
// { abertas: 0, fechadas: 2 }


/* ========================================
   Q3 — A MENSAGEM DO DETETIVE
   Um detetive recebeu uma frase e precisa
   descobrir quantas palavras possuem mais
   de cinco caracteres.
   REGRAS:
   - Considere palavras separadas por espaços.
   - Conte apenas palavras com mais de 5 letras.
   - Retorne a quantidade encontrada.
======================================== */

function contarPalavrasLongas(frase) {
  const resultado = frase
  .split(/\s+/)
  .filter(p => p.length > 5).length;

  return resultado;
}

console.log(contarPalavrasLongas( "O detetive encontrou uma mensagem secreta" ));       // 4
console.log(contarPalavrasLongas( "sol lua mar" ));                                     // 0


/* ========================================
   Q4 — A DISPUTA DOS PILOTOS
   Dois pilotos disputaram uma corrida.
   Você recebe um objeto com os nomes e pontos:
   {
     pilotoA: "Lia",
     pontosA: 85,
     pilotoB: "Ravi",
     pontosB: 92
   }
   REGRAS:
   - Vence quem tiver mais pontos.
   - Se os pontos forem iguais, o resultado
     deve ser "Empate".
   - Retorne o vencedor e a diferença de pontos.
   - Em caso de empate, a diferença será zero.

======================================== */

function resultadoCorrida(corrida) {
  let { pilotoA, pontosA, pilotoB, pontosB } = corrida;

  const vencedor =  pontosA > pontosB ? pilotoA
    : pontosB > pontosA ? pilotoB
    : "Empate";

  const diferenca = Math.abs(pontosA - pontosB);

  return {
    vencedor,
    diferenca
  };
}

console.log(resultadoCorrida({ pilotoA: "Lia", pontosA: 85, pilotoB: "Ravi", pontosB: 92 }));
// { vencedor: "Ravi", diferenca: 7 }

console.log(resultadoCorrida({ pilotoA: "Lia", pontosA: 90, pilotoB: "Ravi", pontosB: 90 }));
// { vencedor: "Empate", diferenca: 0 }

console.log(resultadoCorrida({ pilotoA: "Lia", pontosA: 100, pilotoB: "Ravi", pontosB: 75 }));
// { vencedor: "Lia", diferenca: 25 }