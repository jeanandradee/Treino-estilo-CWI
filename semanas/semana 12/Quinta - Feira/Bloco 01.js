/* ========================================
   B1 — INTERPRETAÇÃO E LÓGICA | CWI
   ========================================
   Q1 — CONTROLE DE LAVANDERIA
   Uma lavanderia registra as peças recebidas
   durante o dia.
   Cada registro possui:
   {
     cliente: "Marina",
     pecas: 5,
     retirado: true
   }
   A função deve retornar:
   - A quantidade total de peças recebidas.
   - Quantas peças já foram retiradas.
   - Os nomes dos clientes que ainda não retiraram
     suas peças.
*/

function analisarLavanderia(registros) {
  const totalPecas = registros.reduce((acc, r) => acc + r.pecas ,0);
  const pecasRetiradas = registros
    .filter(r => r.retirado)
    .reduce((acc, r) => acc + r.pecas ,0);
  const clientesPendentes = registros
    .filter(r => !r.retirado)
    .map(r => r.cliente);

  return {
    totalPecas,
    pecasRetiradas,
    clientesPendentes
  };
}

console.log(analisarLavanderia([ { cliente: "Marina", pecas: 5, retirado: true },{ cliente: "Carlos", pecas: 3, retirado: false },
 { cliente: "Julia", pecas: 4, retirado: true }, { cliente: "Pedro", pecas: 2, retirado: false } ]));
// Esperado: { totalPecas: 14, pecasRetiradas: 9, clientesPendentes: ["Carlos", "Pedro"] }


/* ========================================
   Q2 — ACOMPANHANDO A BATERIA
   Um aplicativo registra o nível de bateria
   de um celular em diferentes momentos.
   Você recebe um array de números.
   A função deve retornar:
   - O maior nível de bateria registrado.
   - O menor nível de bateria registrado.
   - Quantas medições foram realizadas.
*/

function analisarBateria(niveis) {
  const maiorNivel = Math.max(...niveis);
  const menorNivel = Math.min(...niveis);
  const totalMedicoes = niveis.length;

  return {
    maiorNivel,
    menorNivel,
    totalMedicoes
  };
}

console.log(analisarBateria([85, 72, 40, 95, 30, 60]));
// Esperado: { maiorNivel: 95, menorNivel: 30, totalMedicoes: 6 }


/* ========================================
   Q3 — ORGANIZANDO RESERVAS
   Um restaurante registra suas reservas.
   Cada reserva possui:
   {
     cliente: "Ana",
     pessoas: 4,
     confirmada: true
   }
   A função deve retornar:
   - O total de pessoas nas reservas confirmadas.
   - A quantidade de reservas confirmadas.
   - Os nomes dos clientes com reservas não confirmadas.
*/

function analisarReservas(reservas) {
  const confirmadas = reservas.filter(r => r.confirmada);
  const totalPessoas = confirmadas.reduce((acc, r) => acc + r.pessoas ,0);
  const reservasConfirmadas = confirmadas.length;
  const pendentes = reservas
    .filter(r => !r.confirmada)
    .map(r => r.cliente);

  return {
    totalPessoas,
    reservasConfirmadas,
    pendentes
  };
}

console.log(analisarReservas([ { cliente: "Ana", pessoas: 4, confirmada: true }, { cliente: "Bruno", pessoas: 2, confirmada: false },
 { cliente: "Carla", pessoas: 5, confirmada: true }, { cliente: "Diego", pessoas: 3, confirmada: false } ]));

// Esperado: { totalPessoas: 9, reservasConfirmadas: 2, pendentes: ["Bruno", "Diego"] }