/* ========================================
   B3 — CAÇA-BUG | CWI
   ========================================
   Q1 — CONSUMO DE ÁGUA
   Uma casa registra o consumo de água
   de cada dia da semana.
   A função deve retornar:
   - O consumo total da semana.
   - Quantos dias tiveram consumo acima de 150 litros.
*/

function analisarConsumo(registros) {
  let total = 0;
  let diasAcima = 0;

  for (let registro of registros) {

    // ERRO 1: estava usando apenas "=".
    // Isso substituía o total pelo consumo atual.
    // CORREÇÃO: usar "+=" para acumular os valores.
    total += registro.litros;

    // ERRO 2: estava usando "< 150".
    // A questão pede consumo ACIMA de 150.
    // CORREÇÃO: usar "> 150".
    if (registro.litros > 150) {
      diasAcima++;
    }
  }

  return {
    total,
    diasAcima
  };
}

console.log(analisarConsumo([
  { dia: "Segunda", litros: 120 },
  { dia: "Terça", litros: 180 },
  { dia: "Quarta", litros: 160 }
]));
// Esperado:
// { total: 460, diasAcima: 2 }

/* ========================================
   Q2 — ACOMPANHANDO PEDIDOS
   Uma loja acompanha os pedidos realizados.
   A função deve retornar:
   - A quantidade de pedidos entregues.
   - Os nomes dos clientes que ainda aguardam
     a entrega.
*/

function acompanharPedidos(pedidos) {
  let entregues = 0;
  let aguardando = [];

  for (let pedido of pedidos) {

    if (pedido.status === "entregue") {
      // Se o pedido foi entregue,
      // aumenta o contador.
      entregues++;

    } else {
      // ERRO 1: antes, o código adicionava
      // o cliente entregue ao array aguardando.
      // CORREÇÃO: adicionar o cliente somente
      // quando o pedido ainda NÃO foi entregue.
      aguardando.push(pedido.cliente);
    }
  }

  return {
    entregues,
    aguardando
  };
}

console.log(acompanharPedidos([
  { cliente: "Ana", status: "entregue" },
  { cliente: "Carlos", status: "pendente" },
  { cliente: "Julia", status: "pendente" },
  { cliente: "Pedro", status: "entregue" }
]));

// Esperado:
// {
//   entregues: 2,
//   aguardando: ["Carlos", "Julia"]
// }

/* ========================================
   Q3 — ORGANIZANDO COMPROMISSOS
   Uma agenda possui compromissos com seus horários.
   A função deve retornar:
   - Os nomes dos compromissos que começam
     a partir das 14 horas.
   - A quantidade total de compromissos cadastrados.
*/

function organizarAgenda(compromissos) {
  let tarde = [];

  for (let compromisso of compromissos) {

    // ERRO 1: estava usando "> 14".
    // Isso excluía compromissos exatamente às 14h.
    // CORREÇÃO: usar ">= 14", pois a questão
    // pede a partir das 14 horas.

    // ERRO 2: estava adicionando o horário ao array.
    // A questão pede os NOMES dos compromissos.
    // CORREÇÃO: adicionar compromisso.nome.
    if (compromisso.horario >= 14) {
      tarde.push(compromisso.nome);
    }
  }

  return {
    tarde,

    // ERRO 3: antes, estava usando tarde.length.
    // Isso contava somente os compromissos da tarde.
    // CORREÇÃO: usar compromissos.length,
    // que conta todos os compromissos cadastrados.
    total: compromissos.length
  };
}

console.log(organizarAgenda([
  { nome: "Dentista", horario: 9 },
  { nome: "Mercado", horario: 15 },
  { nome: "Academia", horario: 18 },
  { nome: "Reunião", horario: 14 }
]));

// Esperado:
// {
//   tarde: ["Mercado", "Academia", "Reunião"],
//   total: 4
// }