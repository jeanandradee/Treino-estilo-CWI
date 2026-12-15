/* ========================================
   B2 — SITUAÇÕES DO DIA A DIA | CWI
   ========================================
   Q1 — ORGANIZANDO AS DESPESAS
   Marina está tentando controlar os gastos da semana.
   Ela anotou todas as compras que realizou:
   {
     descricao: "Supermercado",
     valor: 150,
     categoria: "Alimentação"
   }
   Ela quer descobrir para onde está indo seu dinheiro.
   A função deve:
   - Calcular o valor total gasto.
   - Contar quantas compras foram registradas.
   - Identificar a compra de maior valor.
   - Se houver empate, manter a primeira compra.
   Retorne:
   {
     totalGasto: número,
     quantidadeCompras: número,
     maiorCompra: descrição ou null
   }
*/

function analisarDespesas(compras) {
  const totalGasto = compras.reduce((acc, c) => acc + c.valor ,0);
  const quantidadeCompras = compras.length;
  const maiorCompra = compras.length === 0 ? null
    : compras.reduce((atual , proximo ) => {
      return atual.valor > proximo.valor 
        ? atual
        : proximo;
    }).descricao;

  return {
    totalGasto,
    quantidadeCompras,
    maiorCompra
  }
}

console.log(analisarDespesas([
  { descricao: "Supermercado", valor: 150, categoria: "Alimentação" },
  { descricao: "Farmácia", valor: 45, categoria: "Saúde" },
  { descricao: "Combustível", valor: 100, categoria: "Transporte" },
  { descricao: "Internet", valor: 120, categoria: "Serviços" }
]));
// {
//   totalGasto: 415,
//   quantidadeCompras: 4,
//   maiorCompra: "Supermercado"
// }


/* ========================================
   Q2 — A ROTINA DE TREINOS
   Rafael começou a frequentar uma academia.
   No final de cada dia, ele registra os exercícios
   que conseguiu realizar:
   {
     dia: "Segunda",
     exercicios: ["Corrida", "Abdominal", "Flexão"]
   }
   Ao final da semana, ele quer acompanhar seu progresso.
   A função deve:
   - Contar o total de exercícios realizados na semana.
   - Contar em quantos dias ele treinou.
   - Montar uma lista com os nomes dos exercícios
     diferentes realizados, sem repetições.
   - Preservar a primeira ocorrência de cada exercício.
   Retorne:
   {
     totalExercicios: número,
     diasTreinados: número,
     exerciciosRealizados: array
   }
*/

function acompanharTreinos(semana) {
  const totalExercicios = semana.reduce((acc, s) => acc + s.exercicios.length ,0);
  
  const diasTreinados = semana.length;

  const exerciciosRealizados = [];

  for (let s of semana) {
    for (let exercicio of s.exercicios) {
      if (!exerciciosRealizados.includes(exercicio)) {
        exerciciosRealizados.push(exercicio);
      }
    }
  }

  return {
    totalExercicios,
    diasTreinados,
    exerciciosRealizados
  };
}

console.log(acompanharTreinos([
  { dia: "Segunda", exercicios: ["Corrida", "Abdominal", "Flexão"] },
  { dia: "Terça", exercicios: ["Corrida", "Agachamento"] },
  { dia: "Quarta", exercicios: ["Flexão", "Prancha"] }
]));
// {
//   totalExercicios: 7,
//   diasTreinados: 3,
//   exerciciosRealizados: [
//     "Corrida", "Abdominal", "Flexão",
//     "Agachamento", "Prancha"
//   ]
// }


/* ========================================
   Q3 — A ENTREGA DO PEDIDO
   Uma pequena loja está acompanhando os pedidos
   feitos pelos clientes.
   Cada pedido possui:
   {
     cliente: "Ana",
     produto: "Fone",
     valor: 80,
     status: "Entregue"
   }
   O responsável pela loja precisa gerar um relatório.
   A função deve:
   - Somar o valor somente dos pedidos entregues.
   - Contar quantos pedidos foram entregues.
   - Identificar os clientes que ainda possuem
     pedidos pendentes.
   - Um cliente deve aparecer apenas uma vez na lista.
   - Preserve a ordem em que os clientes aparecem.
   Retorne:
   {
     valorEntregue: número,
     pedidosEntregues: número,
     clientesPendentes: array
   }
*/

function relatorioPedidos(pedidos) {
  const entregues = pedidos.filter(p => p.status === "Entregue");
  const valorEntregue = entregues.reduce((acc, p) => acc + p.valor ,0);
  const pedidosEntregues = entregues.length;
  const clientesPendentes = [
    ...new Set(
      pedidos
        .filter(p => p.status === "Pendente")
        .map(p => p.cliente)
    )
  ];

  return {
    valorEntregue,
    pedidosEntregues,
    clientesPendentes
  };
}

console.log(relatorioPedidos([
  { cliente: "Ana", produto: "Fone", valor: 80, status: "Entregue" },
  { cliente: "Carlos", produto: "Mouse", valor: 50, status: "Pendente" },
  { cliente: "Ana", produto: "Teclado", valor: 120, status: "Pendente" },
  { cliente: "Bia", produto: "Monitor", valor: 300, status: "Entregue" },
  { cliente: "Carlos", produto: "Cabo", valor: 25, status: "Pendente" }
]));
// {
//   valorEntregue: 380,
//   pedidosEntregues: 2,
//   clientesPendentes: ["Carlos", "Ana"]
// }