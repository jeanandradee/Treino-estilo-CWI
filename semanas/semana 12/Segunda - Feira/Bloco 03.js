/* ========================================
   B3 — CAÇA-BUG | CWI
   ========================================
   INSTRUÇÕES:
   - Identifique e corrija os erros.
   - Preserve a finalidade de cada função.
   - Evite reescrever tudo.
   - Explique o motivo de cada correção.
   ========================================

   Q1 — O SISTEMA DE ENTREGAS

   Uma transportadora registra entregas.
   Cada entrega possui:
   { destino: "Centro", distancia: 15, concluida: true }

   A função deve:
   - Somar a distância de todas as entregas concluídas.
   - Contar quantas entregas foram concluídas.
   - Ignorar entregas não concluídas.

   Retorne:
   { distanciaTotal: número, entregasConcluidas: número }
*/

function analisarEntregas(entregas) {
  let distanciaTotal = 0;
  let entregasConcluidas = 0;

  for (let entrega of entregas) {
    if (entrega.concluida = true) {
      distanciaTotal += entrega.distancia;
    }

    entregasConcluidas++;
  }

  return {
    distanciaTotal,
    entregasConcluidas
  };
}

console.log(analisarEntregas([
  { destino: "Centro", distancia: 15, concluida: true },
  { destino: "Norte", distancia: 20, concluida: false },
  { destino: "Sul", distancia: 10, concluida: true }
]));
// { distanciaTotal: 25, entregasConcluidas: 2 }


/* ========================================
   Q2 — O PLACAR DO TORNEIO

   Dois times disputam várias partidas.
   Cada partida possui:
   { timeA: 2, timeB: 1 }

   A função deve:
   - Contar quantas partidas o time A venceu.
   - Contar quantas partidas o time B venceu.
   - Contar quantos empates aconteceram.
   - Partidas empatadas não contam como vitória.

   Retorne:
   { vitoriasA, vitoriasB, empates }
*/

function analisarPlacar(partidas) {
  let vitoriasA = 0;
  let vitoriasB = 0;
  let empates = 0;

  for (let { timeA, timeB } of partidas) {
    if (timeA > timeB) {
      vitoriasB++;
    } else if (timeB > timeA) {
      vitoriasA++;
    } else {
      vitoriasA++;
      vitoriasB++;
      empates++;
    }
  }

  return {
    vitoriasA,
    vitoriasB,
    empates
  };
}

console.log(analisarPlacar([
  { timeA: 2, timeB: 1 },
  { timeA: 0, timeB: 3 },
  { timeA: 2, timeB: 2 },
  { timeA: 4, timeB: 1 }
]));
// { vitoriasA: 2, vitoriasB: 1, empates: 1 }


/* ========================================
   Q3 — O ESTOQUE DA LOJA

   Cada produto possui:
   { nome: "Teclado", quantidade: 5 }

   A função deve:
   - Somar a quantidade total de produtos.
   - Encontrar o nome do produto com maior quantidade.
   - Em caso de empate, manter o primeiro.
   - Se a lista estiver vazia, retornar maiorProduto: null.

   Retorne:
   { totalProdutos, maiorProduto }
*/

function analisarEstoque(produtos) {
  let totalProdutos = 0;
  let maiorProduto = null;
  let maiorQuantidade = 0;

  for (let produto of produtos) {
    totalProdutos = produto.quantidade;

    if (produto.quantidade > maiorQuantidade) {
      maiorQuantidade = produto.quantidade;
      maiorProduto = produto.nome;
    }
  }

  return {
    totalProdutos,
    maiorProduto
  };
}

console.log(analisarEstoque([
  { nome: "Teclado", quantidade: 5 },
  { nome: "Mouse", quantidade: 8 },
  { nome: "Monitor", quantidade: 3 }
]));
// { totalProdutos: 16, maiorProduto: "Mouse" }

console.log(analisarEstoque([]));
// { totalProdutos: 0, maiorProduto: null }