/* ========================================
   B4 — INTERPRETAÇÃO E CONSTRUÇÃO | CWI
   ========================================
   Q1 — ORGANIZANDO A SEMANA
   Uma pessoa utiliza um aplicativo para organizar
   suas tarefas da semana.
   Cada registro possui:
   {
     dia: "Segunda",
     tarefas: [
       { nome: "Estudar", minutos: 40, concluida: true },
       { nome: "Caminhar", minutos: 30, concluida: false }
     ]
   }
   A função deve gerar um resumo da semana.
   REGRAS:
   - Contar quantas tarefas foram concluídas.
   - Somar os minutos gastos somente nas tarefas concluídas.
   - Criar uma lista com os nomes das tarefas pendentes.
   - Preservar a ordem em que as tarefas aparecem.
   Retorne:
   {
     tarefasConcluidas: número,
     minutosEstudados: número,
     tarefasPendentes: array
   }
   Observação: minutosEstudados representa o tempo
   total das tarefas concluídas, independentemente
   do tipo de atividade.
*/

function resumirSemana(semana) {
  const tarefasConcluidas = semana.flatMap(s => s.tarefas).filter(s => s.concluida === true);
  const minutosEstudados = tarefasConcluidas.reduce((acc, s) => acc + s.minutos ,0);
  const tarefasPendentes = semana
    .flatMap(s => s.tarefas)
    .filter(s => s.concluida === false)
    .map(s => s.nome);

  return {
    tarefasConcluidas: tarefasConcluidas.length,
    minutosEstudados,
    tarefasPendentes
  }
}

console.log(resumirSemana([
  {
    dia: "Segunda",
    tarefas: [
      { nome: "Estudar", minutos: 40, concluida: true },
      { nome: "Caminhar", minutos: 30, concluida: false }
    ]
  },
  {
    dia: "Terça",
    tarefas: [
      { nome: "Ler", minutos: 20, concluida: true },
      { nome: "Organizar quarto", minutos: 25, concluida: false }
    ]
  },
  {
    dia: "Quarta",
    tarefas: [
      { nome: "Estudar", minutos: 50, concluida: true }
    ]
  }
]));
// {
//   tarefasConcluidas: 3,
//   minutosEstudados: 110,
//   tarefasPendentes: ["Caminhar", "Organizar quarto"]
// }


/* ========================================
   Q2 — FECHAMENTO DO MÊS

   Uma pessoa está organizando suas movimentações
   financeiras para entender como terminou o mês.

   Cada movimentação possui:
   {
     descricao: "Salário",
     valor: 2500,
     tipo: "entrada"
   }

   A função deve:
   - Somar todos os valores de entrada.
   - Somar todos os valores de saída.
   - Calcular o saldo final (entradas - saídas).
   - Identificar quantas movimentações foram registradas.
   - Retornar "Positivo", "Negativo" ou "Zerado",
     conforme o saldo final.

   Retorne:
   {
     totalEntradas: número,
     totalSaidas: número,
     saldoFinal: número,
     quantidadeMovimentacoes: número,
     situacao: string
   }
*/

function fecharMes(movimentacoes) {
  const totalEntradas = movimentacoes
    .filter(m => m.tipo === "entrada")
    .reduce((acc, m) => acc + m.valor ,0);
  const totalSaidas = movimentacoes
    .filter(m => m.tipo === "saida")
    .reduce((acc, m) => acc + m.valor ,0);
  const saldoFinal = totalEntradas - totalSaidas;
  const quantidadeMovimentacoes = movimentacoes.length;
  const situacao = saldoFinal > 0 
    ? "Positivo" 
    : saldoFinal < 0 
    ? "Negativo" 
    : "Zerado";

  return {
    totalEntradas,
    totalSaidas,
    saldoFinal,
    quantidadeMovimentacoes,
    situacao
  };
}

console.log(fecharMes([
  { descricao: "Salário", valor: 2500, tipo: "entrada" },
  { descricao: "Aluguel", valor: 900, tipo: "saida" },
  { descricao: "Freelance", valor: 400, tipo: "entrada" },
  { descricao: "Mercado", valor: 350, tipo: "saida" },
  { descricao: "Internet", valor: 100, tipo: "saida" }
]));
// {
//   totalEntradas: 2900,
//   totalSaidas: 1350,
//   saldoFinal: 1550,
//   quantidadeMovimentacoes: 5,
//   situacao: "Positivo"
// }