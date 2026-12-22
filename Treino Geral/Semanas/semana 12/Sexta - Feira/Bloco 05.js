/* ========================================
   B5 — ORGANIZAÇÃO DE UMA POUSADA
   ========================================
   Uma pousada registra as reservas realizadas
   durante a semana.
   Cada reserva possui:
   {
     hospede: "Marina",
     noites: 3,
     valorDiaria: 150,
     status: "confirmada",
     adicionais: ["Café da manhã", "Estacionamento"]
   }
   A função deve gerar um resumo das reservas.
   RETORNE:
   1. totalReservas:
      Quantidade total de reservas registradas.
   2. reservasConfirmadas:
      Quantidade de reservas com status "confirmada".
   3. faturamentoPrevisto:
      Soma do valor de todas as reservas.
      O cálculo de cada reserva é:
      noites * valorDiaria.
   4. hospedesPendentes:
      Array com os nomes dos hóspedes cuja reserva
      ainda não está confirmada.
   5. noitesPorStatus:
      Objeto agrupando a quantidade de noites
      conforme o status da reserva.
   6. adicionais:
      Array com todos os adicionais solicitados,
      sem repetir nenhum item.
   REGRAS:
   - Considere todas as reservas no faturamento.
   - Não repita adicionais.
   - Preserve a ordem em que os adicionais aparecem.
   - Não altere os objetos originais.
   - Resolva tudo dentro de uma única função.
*/

function resumirPousada(reservas) {
  const totalReservas = reservas.length;
  const reservasConfirmadas = reservas.filter(r => r.status === "confirmada").length;
  const faturamentoPrevisto = reservas.reduce((acc, r) => acc + (r.valorDiaria * r.noites) ,0);
  const hospedesPendentes = reservas
    .filter(r => r.status !== "confirmada")
    .map(r => r.hospede);

  const noitesPorStatus = reservas.reduce((acc, r) => {
    acc[r.status] = (acc[r.status] || 0) + r.noites;
    return acc;
  },{});

  const adicionais = [...new Set(
    reservas.flatMap(s => s.adicionais)
  )];

  return {
    totalReservas,
    reservasConfirmadas,
    faturamentoPrevisto,
    hospedesPendentes,
    noitesPorStatus,
    adicionais
  }
}

console.log(resumirPousada([
  {
    hospede: "Marina",
    noites: 3,
    valorDiaria: 150,
    status: "confirmada",
    adicionais: ["Café da manhã", "Estacionamento"]
  },
  {
    hospede: "Carlos",
    noites: 2,
    valorDiaria: 120,
    status: "pendente",
    adicionais: ["Wi-Fi", "Café da manhã"]
  },
  {
    hospede: "Julia",
    noites: 4,
    valorDiaria: 180,
    status: "confirmada",
    adicionais: ["Piscina", "Estacionamento"]
  },
  {
    hospede: "Pedro",
    noites: 1,
    valorDiaria: 100,
    status: "cancelada",
    adicionais: ["Wi-Fi"]
  }
]));

// ESPERADO:
//
// {
//   totalReservas: 4,
//   reservasConfirmadas: 2,
//   faturamentoPrevisto: 1540,
//   hospedesPendentes: ["Carlos", "Pedro"],
//   noitesPorStatus: {
//     confirmada: 7,
//     pendente: 2,
//     cancelada: 1
//   },
//   adicionais: [
//     "Café da manhã",
//     "Estacionamento",
//     "Wi-Fi",
//     "Piscina"
//   ]
// }