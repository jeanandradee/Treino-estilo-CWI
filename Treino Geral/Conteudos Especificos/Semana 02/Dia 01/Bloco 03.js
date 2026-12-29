/* ========================================
   B3 
   ========================================
   Q1 — RELATÓRIO DE VENDAS (ARRAYS + OBJETOS)
   Uma loja registrou as vendas realizadas durante
   o dia.
   Cada venda possui:
   {
     vendedor: "Ana",
     valor: 150,
     status: "concluida"
   }
   Crie uma função que:
   - Considere apenas vendas com status "concluida".
   - Calcule o faturamento total.
   - Identifique quantas vendas foram concluídas.
   - Identifique o vendedor com maior faturamento
     individual.
   Se houver empate, mantenha o primeiro vendedor
   que atingir o maior faturamento.
   Retorne:
   {
     faturamento: total,
     quantidade: total de vendas concluídas,
     destaque: nome do vendedor
   }
   Se não houver vendas concluídas, destaque será null.
*/


function resumirVendas(vendas) {
  const vendidas = vendas.filter(v => v.status === "concluida");

  const faturamento = vendidas.reduce(
    (acc, v) => acc + v.valor, 0
  );

  const totaisPorVendedor = {};

  for (let venda of vendidas) {
    if (totaisPorVendedor[venda.vendedor] === undefined) {
      totaisPorVendedor[venda.vendedor] = 0;
    }

    totaisPorVendedor[venda.vendedor] += venda.valor;
  }

  let destaque = null;
  let maiorFaturamento = -Infinity;

  for (let vendedor in totaisPorVendedor) {
    if (totaisPorVendedor[vendedor] > maiorFaturamento) {
      maiorFaturamento = totaisPorVendedor[vendedor];
      destaque = vendedor;
    }
  }

  return {
    faturamento,
    quantidade: vendidas.length,
    destaque
  };
}


console.log(resumirVendas([
  { vendedor: "Ana", valor: 150, status: "concluida" },
  { vendedor: "Bruno", valor: 200, status: "cancelada" },
  { vendedor: "Ana", valor: 100, status: "concluida" },
  { vendedor: "Carlos", valor: 300, status: "concluida" },
  { vendedor: "Bruno", valor: 80, status: "concluida" }
]));
// {
//   faturamento: 630,
//   quantidade: 4,
//   destaque: "Carlos"
// }


/* ========================================
   Q2 — ORGANIZAÇÃO DE PEDIDOS (STRINGS)
   Uma empresa recebe códigos de pedidos digitados
   pelos funcionários.
   Cada código segue este formato:
   "PED-1234"
   Crie uma função que:
   - Remova espaços das extremidades.
   - Converta os códigos para maiúsculo.
   - Considere válido apenas o código que começa
     com "PED-" e possui exatamente 4 números
     depois do hífen.
   - Ignore códigos inválidos.
   - Não repita códigos válidos.
   Retorne:
   {
     codigos: array de códigos válidos,
     quantidade: total de códigos únicos
   }
*/

function organizarPedidos(codigos) {
  const validos = codigos
    .map(codigo => codigo.trim().toUpperCase())
    .filter(codigo => /^PED-\d{4}$/.test(codigo));

  const unicos = [...new Set(validos)];

  return {
    codigos: unicos,
    quantidade: unicos.length
  };
}

console.log(organizarPedidos([
  " ped-1234 ",
  "PED-5678",
  "ped-1234",
  "PED-123",
  "ABC-1234",
  "PED-12A4",
  "PED-99999"
]));
// {
//   codigos: ["PED-1234", "PED-5678"],
//   quantidade: 2
// }


/* ========================================
   Q3 — RESUMO DE ATENDIMENTOS (OBJETOS)
   Uma clínica registra os atendimentos realizados.
   Cada registro possui:
   {
     profissional: "Marina",
     paciente: "João",
     duracao: 30,
     realizado: true
   }
   Crie uma função que:
   - Considere apenas atendimentos realizados.
   - Calcule o total de minutos de atendimento.
   - Conte quantos pacientes diferentes foram atendidos.
   - Calcule a duração média dos atendimentos realizados.
   Se não houver atendimentos realizados:
   - totalMinutos: 0
   - pacientesUnicos: 0
   - media: 0

   Retorne:
   {
     totalMinutos,
     pacientesUnicos,
     media
   }
*/

function resumirAtendimentos(registros) {
  const realizados = registros.filter(r => r.realizado === true);

  const totalMinutos = realizados.reduce(
    (acc, r) => acc + r.duracao, 0
  );

  const pacientes = realizados.map(r => r.paciente);

  const pacientesUnicos = new Set(pacientes).size;

  const media = realizados.length === 0
    ? 0
    : totalMinutos / realizados.length;

  return {
    totalMinutos,
    pacientesUnicos,
    media
  };
}

console.log(resumirAtendimentos([
  { profissional: "Marina", paciente: "João", duracao: 30, realizado: true },
  { profissional: "Carlos", paciente: "Ana", duracao: 45, realizado: true },
  { profissional: "Marina", paciente: "João", duracao: 20, realizado: true },
  { profissional: "Carlos", paciente: "Pedro", duracao: 40, realizado: false }
]));
// {
//   totalMinutos: 95,
//   pacientesUnicos: 2,
//   media: 31.666666666666668
// }