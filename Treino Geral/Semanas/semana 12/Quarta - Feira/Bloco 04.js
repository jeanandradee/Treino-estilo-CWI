/* ========================================
   B4 — PRÁTICA | CWI
   ========================================
   Q1 — ORGANIZANDO A ROTINA DE ESTUDOS
   Uma pessoa registra suas sessões de estudo
   durante a semana.
   Cada registro possui:
   {
     materia: "JavaScript",
     minutos: 60,
     concluido: true
   }
   A função deve retornar:
   - O total de minutos estudados nas sessões concluídas.
   - A quantidade de sessões concluídas.
   - Os nomes das matérias das sessões ainda não concluídas.
*/

function resumirEstudos(sessoes) {

  const concluidas = sessoes.filter(s => s.concluido);

  const minutosEstudados = concluidas.reduce(
    (acc, s) => acc + s.minutos, 0
  );

  const sessoesConcluidas = concluidas.length;

  const pendentes = sessoes
    .filter(s => !s.concluido)
    .map(s => s.materia);

  return {
    minutosEstudados,
    sessoesConcluidas,
    pendentes
  };
}

console.log(resumirEstudos([
  { materia: "JavaScript", minutos: 60, concluido: true },
  { materia: "Lógica", minutos: 40, concluido: false },
  { materia: "HTML", minutos: 30, concluido: true },
  { materia: "CSS", minutos: 50, concluido: false }
]));

// Esperado:
// {
//   minutosEstudados: 90,
//   sessoesConcluidas: 2,
//   pendentes: ["Lógica", "CSS"]
// }

/* ========================================
   Q2 — MONTANDO A LISTA DE COMPRAS
   Uma pessoa organizou sua lista de compras
   separando os produtos por categoria.
   Cada categoria possui:
   {
     categoria: "Limpeza",
     itens: ["Detergente", "Sabão", "Esponja"]
   }
   A função deve retornar:
   - A quantidade total de produtos da lista.
   - A quantidade de categorias.
   - Uma lista única com todos os produtos,
     mantendo a ordem original.
*/

function organizarCompras(categorias) {

  const totalProdutos = categorias.reduce(
    (acc, c) => acc + c.itens.length, 0
  );

  const totalCategorias = categorias.length;

  const produtos = categorias.flatMap(c => c.itens);

  return {
    totalProdutos,
    totalCategorias,
    produtos
  };
}

console.log(organizarCompras([
  {
    categoria: "Limpeza",
    itens: ["Detergente", "Sabão", "Esponja"]
  },
  {
    categoria: "Alimentação",
    itens: ["Arroz", "Feijão"]
  },
  {
    categoria: "Higiene",
    itens: ["Shampoo", "Sabonete"]
  }
]));

// Esperado:
// {
//   totalProdutos: 7,
//   totalCategorias: 3,
//   produtos: [
//     "Detergente",
//     "Sabão",
//     "Esponja",
//     "Arroz",
//     "Feijão",
//     "Shampoo",
//     "Sabonete"
//   ]
// }