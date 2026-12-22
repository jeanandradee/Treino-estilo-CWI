/* ========================================
   B2 — SITUAÇÕES DO DIA A DIA | CWI
   ========================================
   Q1 — ATENDIMENTO NA CLÍNICA
   Uma clínica registra os atendimentos realizados
   durante o dia.
   Cada atendimento possui:
   {
     paciente: "Marina",
     especialidade: "Dentista",
     duracao: 40,
     compareceu: true
   }
   A recepção precisa gerar um resumo do dia.
   A função deve:
   - Contar quantos pacientes compareceram.
   - Somar a duração dos atendimentos realizados.
   - Retornar os nomes dos pacientes que não compareceram.
   - Preservar a ordem original.
   Retorne:
   {
     pacientesAtendidos: número,
     duracaoTotal: número,
     faltaram: array
   }
*/

function resumirAtendimentos(atendimentos) {
  const atendidos = atendimentos.filter(a => a.compareceu);

  const pacientesAtendidos = atendidos.length;

  const duracaoTotal = atendidos.reduce(
    (acc, a) => acc + a.duracao, 0
  );

  const faltaram = atendimentos
    .filter(a => !a.compareceu)
    .map(a => a.paciente);

  return {
    pacientesAtendidos,
    duracaoTotal,
    faltaram
  };
}

console.log(resumirAtendimentos([
  { paciente: "Marina", especialidade: "Dentista", duracao: 40, compareceu: true },
  { paciente: "Lucas", especialidade: "Clínico", duracao: 30, compareceu: false },
  { paciente: "Paula", especialidade: "Dermatologista", duracao: 50, compareceu: true },
  { paciente: "Rafael", especialidade: "Clínico", duracao: 25, compareceu: false }
]));
// {
//   pacientesAtendidos: 2,
//   duracaoTotal: 90,
//   faltaram: ["Lucas", "Rafael"]
// }


/* ========================================
   Q2 — PLANEJANDO UMA VIAGEM
   Uma pessoa está organizando os gastos de uma viagem.
   Cada despesa possui:
   {
     descricao: "Hotel",
     valor: 300,
     categoria: "Hospedagem"
   }
   Ela definiu um orçamento de 1000 reais.
   A função deve:
   - Somar todas as despesas.
   - Calcular quanto ainda resta do orçamento.
   - Retornar as descrições das despesas acima de 200 reais.
   - Informar se o orçamento foi ultrapassado.
   Retorne:
   {
     totalGasto: número,
     saldoOrcamento: número,
     despesasAltas: array,
     ultrapassouOrcamento: boolean
   }
*/

function analisarViagem(despesas, orcamento) {
  const totalGasto = despesas.reduce(
    (acc, d) => acc + d.valor, 0
  );

  const saldoOrcamento = orcamento - totalGasto;

  const despesasAltas = despesas
    .filter(d => d.valor > 200)
    .map(d => d.descricao);

  const ultrapassouOrcamento = totalGasto > orcamento;

  return {
    totalGasto,
    saldoOrcamento,
    despesasAltas,
    ultrapassouOrcamento
  };
}

console.log(analisarViagem([
  { descricao: "Hotel", valor: 300, categoria: "Hospedagem" },
  { descricao: "Alimentação", valor: 180, categoria: "Comida" },
  { descricao: "Passeio", valor: 250, categoria: "Lazer" },
  { descricao: "Transporte", valor: 120, categoria: "Transporte" }
], 1000));
// {
//   totalGasto: 850,
//   saldoOrcamento: 150,
//   despesasAltas: ["Hotel", "Passeio"],
//   ultrapassouOrcamento: false
// }


/* ========================================
   Q3 — USO DE UM APLICATIVO
   Um aplicativo registra quanto tempo cada pessoa
   passou utilizando diferentes funcionalidades.
   Cada registro possui:
   {
     usuario: "Ana",
     funcionalidade: "Mensagens",
     minutos: 25
   }
   A equipe quer entender quais funcionalidades
   receberam mais tempo de utilização.
   A função deve:
   - Somar os minutos de todos os registros.
   - Contar quantos usuários diferentes utilizaram
     o aplicativo.
   - Criar um objeto com o total de minutos
     por funcionalidade.
   - Se uma funcionalidade aparecer várias vezes,
     somar seus minutos.
   Retorne:
   {
     minutosTotais: número,
     usuariosDiferentes: número,
     tempoPorFuncionalidade: objeto
   }
*/

function analisarUsoAplicativo(registros) {
  const minutosTotais = registros.reduce(
    (acc, r) => acc + r.minutos, 0
  );

  const usuariosDiferentes = new Set(
    registros.map(r => r.usuario)
  ).size;

  const tempoPorFuncionalidade = {};

  registros.forEach(r => {
    tempoPorFuncionalidade[r.funcionalidade] =
      (tempoPorFuncionalidade[r.funcionalidade] || 0) + r.minutos;
  });

  return {
    minutosTotais,
    usuariosDiferentes,
    tempoPorFuncionalidade
  };
}

console.log(analisarUsoAplicativo([
  { usuario: "Ana", funcionalidade: "Mensagens", minutos: 25 },
  { usuario: "Carlos", funcionalidade: "Vídeos", minutos: 40 },
  { usuario: "Ana", funcionalidade: "Vídeos", minutos: 15 },
  { usuario: "Bia", funcionalidade: "Mensagens", minutos: 20 },
  { usuario: "Carlos", funcionalidade: "Fotos", minutos: 10 }
]));
// {
//   minutosTotais: 110,
//   usuariosDiferentes: 3,
//   tempoPorFuncionalidade: {
//     Mensagens: 45,
//     Vídeos: 55,
//     Fotos: 10
//   }
// }