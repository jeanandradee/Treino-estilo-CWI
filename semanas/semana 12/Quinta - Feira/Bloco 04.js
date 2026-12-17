/* ========================================
   B4 — PRÁTICA | CWI
   ========================================
   Q1 — ORGANIZANDO AS CONTAS DA CASA
   Uma pessoa registra suas contas mensais.
   Cada conta possui:
   {
     nome: "Internet",
     valor: 120,
     vencimento: 15,
     paga: false
   }
   A função deve retornar:
   - O valor total de todas as contas.
   - O valor total das contas que já foram pagas.
   - Os nomes das contas que ainda estão pendentes.
   - O nome da conta com o maior valor.
   Em caso de empate no maior valor,
   mantenha a primeira conta encontrada.
*/

function analisarContas(contas) {
  const totalContas = contas.reduce((acc, c) => acc + c.valor ,0);
  const totalPago = contas
    .filter(c => c.paga)
    .reduce((acc, c) => acc + c.valor ,0);

  const pendentes = contas
    .filter(c => !c.paga)
    .map(c => c.nome);

  const maiorConta = contas.length === 0 ? null
    : contas.reduce((atual, proxima) => {
      return atual.valor >= proxima.valor
        ? atual
        : proxima;
    }).nome;

  return {
    totalContas,
    totalPago,
    pendentes,
    maiorConta
  };
}

console.log(analisarContas([ { nome: "Internet", valor: 120, vencimento: 15, paga: true },
 { nome: "Energia", valor: 180, vencimento: 10, paga: false }, { nome: "Água", valor: 80, vencimento: 20, paga: true },
 { nome: "Aluguel", valor: 900, vencimento: 5, paga: false } ]));

// Esperado: { totalContas: 1280, totalPago: 200, pendentes: ["Energia", "Aluguel"], maiorConta: "Aluguel" }


/* ========================================
   Q2 — RESUMO DE ATIVIDADES DA SEMANA
   Um aplicativo registra as atividades realizadas
   por uma pessoa durante a semana.
   Cada registro possui:
   {
     atividade: "Caminhada",
     dia: "Segunda",
     minutos: 30
   }
   A função deve retornar:
   - O total de minutos de todas as atividades.
   - Quantas atividades foram registradas.
   - Um objeto com o total de minutos por atividade.
   - O nome da atividade que acumulou mais minutos.
   Em caso de empate, mantenha a primeira
   atividade que atingiu o maior total.
*/

function resumirAtividades(registros) {
  const totalMinutos = registros.reduce((acc, r) => acc + r.minutos ,0);
  const totalAtividades = registros.length;
  const minutosPorAtividade = registros.reduce((acc, r) => {
    acc[r.atividade] = (acc[r.atividade] || 0) + r.minutos
    return acc
  },{});

  let atividadeMaisLonga = null;
  let valorAtividadeMaisLonga = 0;

  for (let key in minutosPorAtividade) {
    if (atividadeMaisLonga === null || minutosPorAtividade[key] > valorAtividadeMaisLonga) {
      valorAtividadeMaisLonga = minutosPorAtividade[key];
      atividadeMaisLonga = key;
    }
  }

  return {
    totalMinutos,
    totalAtividades,
    minutosPorAtividade,
    atividadeMaisLonga
  };
}

console.log(resumirAtividades([
  { atividade: "Caminhada", dia: "Segunda", minutos: 30 },
  { atividade: "Leitura", dia: "Terça", minutos: 40 },
  { atividade: "Caminhada", dia: "Quarta", minutos: 20 },
  { atividade: "Musculação", dia: "Sexta", minutos: 50 },
  { atividade: "Leitura", dia: "Sábado", minutos: 10 }
]));

// Esperado: { totalMinutos: 150, totalAtividades: 5, minutosPorAtividade: { Caminhada: 50, Leitura: 50, Musculação: 50 },
// atividadeMaisLonga: "Caminhada" }