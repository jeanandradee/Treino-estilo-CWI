/* ========================================
   B3 — CAÇA-BUG | CWI
   ========================================
   Q1 — CONTROLE DE GASTOS MENSAIS
   Uma pessoa registra seus gastos durante
   alguns dias.
   A função deve retornar:
   - O valor total dos gastos.
   - Quantos gastos foram superiores a R$ 100.
   - Os nomes das categorias que tiveram gastos
     superiores a R$ 100.
*/

function analisarGastos(gastos) {
  let total = 0;
  let quantidadeAltos = 0;
  let categoriasAltas = [];

  for (let gasto of gastos) {
    // CORREÇÃO 1:
    // Antes estava: total = gasto.valor;
    // Isso substituía o valor anterior a cada repetição.
    // Com +=, acumulamos todos os gastos.
    total += gasto.valor;

    if (gasto.valor > 100) {
      quantidadeAltos++;

      // CORREÇÃO 2:
      // Antes estava: categoriasAltas.push(gasto.valor);
      // O exercício pede o nome da categoria, não o valor.
      categoriasAltas.push(gasto.categoria);
    }
  }

  return {
    total,
    quantidadeAltos,
    categoriasAltas
  };
}

console.log(analisarGastos([
  { categoria: "Mercado", valor: 150 },
  { categoria: "Transporte", valor: 40 },
  { categoria: "Internet", valor: 120 },
  { categoria: "Lanche", valor: 30 }
]));

// Esperado:
// {
//   total: 340,
//   quantidadeAltos: 2,
//   categoriasAltas: ["Mercado", "Internet"]
// }


/* ========================================
   Q2 — ORGANIZANDO CONTATOS
   Uma agenda telefônica possui uma lista
   de contatos.
   Cada contato possui:
   {
     nome: "Marina",
     telefone: "99999-1111",
     favorito: true
   }
   A função deve retornar:
   - A quantidade de contatos favoritos.
   - Os nomes dos contatos que NÃO são favoritos.
   - Os telefones dos contatos favoritos.
*/

function organizarContatos(contatos) {
  let favoritos = 0;
  let naoFavoritos = [];
  let telefonesFavoritos = [];

  for (let contato of contatos) {

    if (contato.favorito) {
      favoritos++;

      // CORREÇÃO 1:
      // Antes estava dentro do IF dos favoritos.
      // Mas o exercício pede os contatos NÃO favoritos.
      // Portanto, os nomes devem ser adicionados no ELSE.
      telefonesFavoritos.push(contato.telefone);

      // CORREÇÃO 2:
      // Antes estava: telefonesFavoritos.push(contato.nome);
      // O correto é contato.telefone, pois precisamos
      // retornar os números dos contatos favoritos.

    } else {
      // CORREÇÃO 3:
      // O ELSE identifica os contatos que não são favoritos.
      naoFavoritos.push(contato.nome);
    }
  }

  return {
    favoritos,
    naoFavoritos,
    telefonesFavoritos
  };
}

console.log(organizarContatos([
  { nome: "Marina", telefone: "99999-1111", favorito: true },
  { nome: "Carlos", telefone: "99999-2222", favorito: false },
  { nome: "Julia", telefone: "99999-3333", favorito: true },
  { nome: "Pedro", telefone: "99999-4444", favorito: false }
]));

// Esperado:
// {
//   favoritos: 2,
//   naoFavoritos: ["Carlos", "Pedro"],
//   telefonesFavoritos: ["99999-1111", "99999-3333"]
// }


/* ========================================
   Q3 — ACOMPANHANDO ENTREGAS
   Uma loja acompanha o status das entregas.
   Cada entrega possui:
   {
     pedido: "Pedido 01",
     status: "entregue",
     dias: 2
   }
   A função deve retornar:
   - A quantidade de entregas concluídas.
   - A média de dias das entregas concluídas.
   - Os nomes dos pedidos que ainda estão pendentes.
   Considere que existe pelo menos uma entrega concluída.
*/

function analisarEntregas(entregas) {
  let concluidas = 0;
  let totalDias = 0;
  let pendentes = [];

  for (let entrega of entregas) {

    if (entrega.status === "entregue") {
      concluidas++;

      // CORREÇÃO 1:
      // Antes estava: totalDias = entrega.dias;
      // Isso substituía os dias da entrega anterior.
      // Com +=, acumulamos os dias de todas as entregas.
      totalDias += entrega.dias;

    } else {
      // CORREÇÃO 2:
      // Antes estava: pendentes.push(entrega.status);
      // Isso adicionava a palavra "pendente".
      // O exercício pede o nome do pedido.
      pendentes.push(entrega.pedido);
    }
  }

  return {
    concluidas,
    // A média é calculada dividindo a soma dos dias
    // pela quantidade de entregas concluídas.
    mediaDias: totalDias / concluidas,

    pendentes
  };
}

console.log(analisarEntregas([
  { pedido: "Pedido 01", status: "entregue", dias: 2 },
  { pedido: "Pedido 02", status: "pendente", dias: 0 },
  { pedido: "Pedido 03", status: "entregue", dias: 4 },
  { pedido: "Pedido 04", status: "pendente", dias: 0 }
]));

// Esperado:
// {
//   concluidas: 2,
//   mediaDias: 3,
//   pendentes: ["Pedido 02", "Pedido 04"]
// }