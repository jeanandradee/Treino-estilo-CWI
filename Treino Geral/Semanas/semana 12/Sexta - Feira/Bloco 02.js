/* ========================================
   B2 — SITUAÇÕES DO DIA A DIA | CWI
   ========================================
   Q1 — ORGANIZANDO CONSULTAS
   Uma clínica registra os horários das consultas.
   Cada consulta possui:
   {
     paciente: "Marina",
     horario: 9,
     compareceu: true
   }
   A função deve retornar:
   - A quantidade total de consultas.
   - Quantos pacientes compareceram.
   - Os nomes dos pacientes que faltaram.
   - Os horários das consultas em ordem crescente.
*/

function organizarConsultas(consultas) {
  const totalConsultas = consultas.length;
  const comparecimentos = consultas.filter((c) => c.compareceu).length;
  const faltaram = consultas
    .filter((c) => !c.compareceu)
    .map((c) => c.paciente);

  const horarios = consultas.map((c) => c.horario);

  horarios.sort((a, b) => a - b);

  return {
    totalConsultas,
    comparecimentos,
    faltaram,
    horarios,
  };
}

console.log(
  organizarConsultas([
    { paciente: "Marina", horario: 14, compareceu: true },
    { paciente: "Carlos", horario: 9, compareceu: false },
    { paciente: "Julia", horario: 11, compareceu: true },
    { paciente: "Pedro", horario: 8, compareceu: false },
  ]),
);
// Esperado: { totalConsultas: 4, comparecimentos: 2, faltaram: ["Carlos", "Pedro"], horarios: [8, 9, 11, 14] }

/* ========================================
   Q2 — CONTROLE DE ESTOQUE DE BEBIDAS
   Um mercado registra a quantidade de bebidas
   disponíveis em seu estoque.
   Cada produto possui:
   {
     nome: "Suco",
     quantidade: 12,
     categoria: "Natural"
   }
   A função deve retornar:
   - A quantidade total de unidades no estoque.
   - Os nomes dos produtos com menos de 10 unidades.
   - Um objeto com a quantidade total de unidades
     agrupadas por categoria.
*/

function analisarEstoqueBebidas(produtos) {
  const totalUnidades = produtos.reduce((acc, p) => acc + p.quantidade, 0);
  const estoqueBaixo = produtos
    .filter((p) => p.quantidade < 10)
    .map((p) => p.nome);

  const unidadesPorCategoria = produtos.reduce((acc, p) => {
    acc[p.categoria] = (acc[p.categoria] || 0) + p.quantidade;
    return acc;
  }, {});

  return {
    totalUnidades,
    estoqueBaixo,
    unidadesPorCategoria,
  };
}

console.log(
  analisarEstoqueBebidas([
    { nome: "Suco", quantidade: 12, categoria: "Natural" },
    { nome: "Refrigerante", quantidade: 8, categoria: "Industrializada" },
    { nome: "Água", quantidade: 20, categoria: "Natural" },
    { nome: "Chá", quantidade: 5, categoria: "Natural" },
  ]),
);

// Esperado: { totalUnidades: 45, estoqueBaixo: ["Refrigerante", "Chá"],
// unidadesPorCategoria: { Natural: 37, Industrializada: 8 } }

/* ========================================
   Q3 — RESUMO DE UMA VIAGEM
   Uma pessoa registra os gastos realizados
   durante uma viagem.
   Cada gasto possui:
   {
     descricao: "Almoço",
     valor: 45,
     categoria: "Alimentação"
   }
   A função deve retornar:
   - O valor total gasto.
   - A categoria com maior gasto acumulado.
   - Os gastos que custaram mais de R$ 100,
     retornando suas descrições.
   Em caso de empate na categoria com maior gasto,
   mantenha a primeira categoria que atingiu
   esse valor acumulado.
*/

function resumirViagem(gastos) {
  const totalGasto = gastos.reduce((acc, g) => acc + g.valor, 0);

  const gastosPorCategoria = gastos.reduce((acc, g) => {
    acc[g.categoria] = (acc[g.categoria] || 0) + g.valor;
    return acc;
  }, {});

  const categoriaMaiorGasto = Object.keys(gastosPorCategoria).reduce(
    (atual, proxima) => {
      return gastosPorCategoria[atual] >= gastosPorCategoria[proxima]
        ? atual
        : proxima;
    }
  );

  const gastosAltos = gastos
    .filter((g) => g.valor > 100)
    .map((g) => g.descricao);

  return {
    totalGasto,
    categoriaMaiorGasto,
    gastosAltos,
  };
}

console.log(
  resumirViagem([
    { descricao: "Almoço", valor: 45, categoria: "Alimentação" },
    { descricao: "Hotel", valor: 250, categoria: "Hospedagem" },
    { descricao: "Jantar", valor: 80, categoria: "Alimentação" },
    { descricao: "Passeio", valor: 120, categoria: "Lazer" },
    { descricao: "Diária extra", valor: 180, categoria: "Hospedagem" },
  ]),
);

// Esperado:
// {
//   totalGasto: 675,
//   categoriaMaiorGasto: "Hospedagem",
//   gastosAltos: ["Hotel", "Passeio", "Diária extra"]
// }
