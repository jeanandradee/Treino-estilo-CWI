/* ========================================
   B5 — DESAFIO INTEGRADO FINAL | CWI
   ======================================== 
   Q1 — A GRANDE FEIRA DE TECNOLOGIA
Uma feira recebeu vários expositores.
Cada expositor possui:
{
  nome: "Lia",
  vendas: [
    { produto: "Robô", quantidade: 2, preco: 100 },
    { produto: "Drone", quantidade: 1, preco: 200 }
  ]
}
SUA MISSÃO:
1. Calcule o faturamento total de cada expositor.
   faturamento = quantidade * preco.
2. Calcule o faturamento geral da feira.
3. Identifique o expositor com maior faturamento.
   Em caso de empate, mantenha quem apareceu primeiro.
4. Agrupe a quantidade vendida por produto,
   considerando todos os expositores.
5. Ordene os expositores do maior faturamento
   para o menor, preservando empates.
RETORNE:
{
  faturamentoTotal: número,
  destaque: nome ou null,
  produtosVendidos: objeto,
  expositores: [
    { nome: "Lia", faturamento: 400 }
  ]
}
Se a lista estiver vazia:
{
  faturamentoTotal: 0,
  destaque: null,
  produtosVendidos: {},
  expositores: []
}
======================================== */

function resultadoFeira(lista) {
  if (lista.length === 0) {
    return {
      faturamentoTotal: 0,
      destaque: null,
      produtosVendidos: {},
      expositores: []
    };
  }

  let faturamentoTotal = 0;
  let destaque = null;
  let maiorFaturamento = -1;
  let produtosVendidos = {};
  let expositores = [];

  for (let { nome, vendas } of lista) {
    let faturamento = 0;

    for (let { produto, quantidade, preco } of vendas) {
      let total = quantidade * preco;

      faturamentoTotal += total;
      faturamento += total;

      if (produtosVendidos[produto]) {
        produtosVendidos[produto] += quantidade;
      } else {
        produtosVendidos[produto] = quantidade;
      }
    }

    if (faturamento > maiorFaturamento) {
      maiorFaturamento = faturamento;
      destaque = nome;
    }

    expositores.push({ nome, faturamento });
  }

  expositores.sort((a, b) => b.faturamento - a.faturamento);

  return {
    faturamentoTotal,
    destaque,
    produtosVendidos,
    expositores
  };
}

console.log(resultadoFeira([
  {
    nome: "Lia",
    vendas: [
      { produto: "Robô", quantidade: 2, preco: 100 },
      { produto: "Drone", quantidade: 1, preco: 200 }
    ]
  },
  {
    nome: "Ravi",
    vendas: [
      { produto: "Robô", quantidade: 3, preco: 100 },
      { produto: "Sensor", quantidade: 2, preco: 50 }
    ]
  },
  {
    nome: "Noah",
    vendas: [
      { produto: "Drone", quantidade: 2, preco: 200 },
      { produto: "Sensor", quantidade: 1, preco: 50 }
    ]
  }
]));
// {
//   faturamentoTotal: 1150,
//   destaque: "Ravi",
//   produtosVendidos: {
//     Robô: 5,
//     Drone: 3,
//     Sensor: 3
//   },
//   expositores: [
//     { nome: "Ravi", faturamento: 400 },
//     { nome: "Noah", faturamento: 450 },
//     { nome: "Lia", faturamento: 400 }
//   ]
// }
