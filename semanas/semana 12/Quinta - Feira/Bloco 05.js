/* ========================================
   B5 — DESAFIO FINAL INTEGRADO | CWI
   ========================================
   Uma pousada registra as reservas realizadas
   durante o mês.
   Cada reserva possui:
   {
     cliente: "Marina",
     noites: 3,
     valorDiaria: 180,
     confirmada: true,
     cidade: "Recife"
   }
   Sua função deve retornar:
   1. O valor total de todas as reservas,
      considerando noites * valorDiaria.
   2. O valor total das reservas confirmadas.
   3. A quantidade de reservas confirmadas.
   4. Os nomes dos clientes com reservas
      ainda não confirmadas.
   5. Um objeto com a quantidade de reservas
      por cidade.
   6. A cidade com mais reservas.
      Em caso de empate, mantenha a primeira
      cidade que atingiu a maior quantidade.  
   ======================================== */

function analisarReservas(reservas) {
  const valorTotal = reservas.reduce((acc, r) => acc + r.valorDiaria * r.noites ,0);
  const valorConfirmado = reservas
    .filter(r => r.confirmada)
    .reduce((acc, r) => acc + r.valorDiaria * r.noites ,0);
 
  const quantidadeConfirmadas = reservas.filter(r => r.confirmada).length;
  const clientesPendentes = reservas
    .filter(r => !r.confirmada)
    .map(r => r.cliente);
  
  const reservasPorCidade = reservas.reduce((acc, r) => {
    acc[r.cidade] = (acc[r.cidade] || 0) + 1;
    return acc;
  },{});

  let cidadeMaisReservada = null;
  let quantidadeDeReservas = 0;

  for (let key in reservasPorCidade) {
    if (cidadeMaisReservada === null || reservasPorCidade[key] > quantidadeDeReservas) {
      cidadeMaisReservada = key;
      quantidadeDeReservas = reservasPorCidade[key];
    }
  }

  return {
    valorTotal,
    valorConfirmado,
    quantidadeConfirmadas,
    clientesPendentes,
    reservasPorCidade,
    cidadeMaisReservada
  };
}

console.log(analisarReservas([
  {
    cliente: "Marina",
    noites: 3,
    valorDiaria: 180,
    confirmada: true,
    cidade: "Recife"
  },
  {
    cliente: "Carlos",
    noites: 2,
    valorDiaria: 150,
    confirmada: false,
    cidade: "João Pessoa"
  },
  {
    cliente: "Julia",
    noites: 4,
    valorDiaria: 200,
    confirmada: true,
    cidade: "Recife"
  },
  {
    cliente: "Pedro",
    noites: 2,
    valorDiaria: 180,
    confirmada: true,
    cidade: "Natal"
  },
  {
    cliente: "Ana",
    noites: 3,
    valorDiaria: 150,
    confirmada: false,
    cidade: "João Pessoa"
  }
]));

// Esperado:
//
// {
//   valorTotal: 2070,
//   valorConfirmado: 1340,
//   quantidadeConfirmadas: 3,
//   clientesPendentes: ["Carlos", "Ana"],
//   reservasPorCidade: {
//     Recife: 2,
//     "João Pessoa": 2,
//     Natal: 1
//   },
//   cidadeMaisReservada: "Recife"
// }