
/* ========================================
   B3 — CAÇA-BUG | CWI
   ========================================

   Q1 — LISTA DE TAREFAS

   Uma pessoa registra as tarefas que precisa
   realizar durante o dia.

   Cada tarefa possui:
   {
     nome: "Estudar",
     concluida: true
   }

   A função deve:
   - Contar quantas tarefas foram concluídas.
   - Retornar os nomes das tarefas pendentes.
   - Retornar a quantidade total de tarefas.
*/

function organizarTarefas(tarefas) {
  let concluidas = 0;
  const pendentes = [];

  for (let tarefa of tarefas) {
    if (tarefa.concluida === true) {
      concluidas++;
    } else {
      pendentes.push(tarefa.nome);
    }
  }

  return {
    concluidas,
    pendentes,
    total: tarefas.length
  };
}

console.log(organizarTarefas([
  { nome: "Estudar", concluida: true },
  { nome: "Lavar roupa", concluida: false },
  { nome: "Fazer compras", concluida: false },
  { nome: "Organizar quarto", concluida: true }
]));

// {
//   concluidas: 2,
//   pendentes: ["Lavar roupa", "Fazer compras"],
//   total: 4
// }


/* ========================================
   Q2 — CONTROLE DE PEDIDOS

   Uma loja registra os valores dos pedidos
   realizados pelos clientes.

   Cada pedido possui:
   {
     cliente: "Ana",
     valor: 150
   }

   A função deve:
   - Somar o valor de todos os pedidos.
   - Contar quantos pedidos possuem valor
     acima de 100 reais.
   - Retornar a média dos valores dos pedidos.
   - Se não houver pedidos, a média deve ser 0.
*/

function analisarPedidos(pedidos) {
  let total = 0;
  let acimaDe100 = 0;

  for (let pedido of pedidos) {
    total += pedido.valor;

    if (pedido.valor > 100) {
      acimaDe100++;
    }
  }

  const media = pedidos.length > 0
    ? total / pedidos.length
    : 0;

  return {
    total,
    acimaDe100,
    media
  };
}

console.log(analisarPedidos([
  { cliente: "Ana", valor: 150 },
  { cliente: "Carlos", valor: 80 },
  { cliente: "Bia", valor: 200 },
  { cliente: "João", valor: 70 }
]));

// {
//   total: 500,
//   acimaDe100: 2,
//   media: 125
// }


/* ========================================
   Q3 — AGENDA DA SEMANA

   Uma pessoa organiza seus compromissos
   em uma agenda.

   Cada compromisso possui:
   {
     atividade: "Dentista",
     confirmado: true
   }

   A função deve:
   - Retornar uma lista com as atividades confirmadas.
   - Contar quantos compromissos não foram confirmados.
   - Preservar a ordem original dos compromissos.
*/

function organizarAgenda(compromissos) {
  const confirmados = [];
  let naoConfirmados = 0;

  for (let compromisso of compromissos) {
    if (compromisso.confirmado === true) {
      confirmados.push(compromisso.atividade);
    } else {
      naoConfirmados++;
    }
  }

  return {
    confirmados,
    naoConfirmados
  };
}

console.log(organizarAgenda([
  { atividade: "Dentista", confirmado: true },
  { atividade: "Reunião", confirmado: false },
  { atividade: "Academia", confirmado: true },
  { atividade: "Mercado", confirmado: false }
]));

// {
//   confirmados: ["Dentista", "Academia"],
//   naoConfirmados: 2
// }
