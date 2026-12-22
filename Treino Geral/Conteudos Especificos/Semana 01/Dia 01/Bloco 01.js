/* ========================================
   B1 — REFORÇO DE FUNDAMENTOS
   ========================================
   Q1 — PEDIDO EM JSON
   Uma loja recebe os pedidos em formato JSON
   (uma string).
   Crie a função resumirPedido(dados) que:

   - Converta a string JSON em um objeto.
   - Retorne o nome do cliente.
   - Retorne o valor total do pedido.
   - Retorne o status do pedido.

*/

function resumirPedido(dados) {
  const obj = JSON.parse(dados);

  return obj;
}

console.log(resumirPedido('{"cliente":"Marina","total":85,"status":"enviado"}' ));
// Esperado: { cliente: "Marina", total: 85, status: "enviado" }


/* ========================================
   Q2 — ORGANIZAÇÃO DE PRATELEIRAS
   Uma biblioteca organiza seus livros em
   uma matriz, onde cada linha representa
   uma prateleira.
   Crie a função contarLivros(matriz) que:
   - Retorne a quantidade total de livros.
   - Conte quantos livros existem na segunda
     prateleira.
   - Retorne o nome de todos os livros.
*/

function contarLivros(matriz) {
  const totalLivros = matriz.reduce((acc, l) => acc + l.length ,0);
  const segundaPrateleira = matriz[1]?.length ?? 0;
  const livros = matriz.flatMap(l => l);

  return {
    totalLivros,
    segundaPrateleira,
    livros
  }
}

console.log(contarLivros([
  ["Dom Casmurro", "O Hobbit"],
  ["A Revolução dos Bichos"],
  ["Harry Potter", "O Pequeno Príncipe", "It"]
]));

// Esperado:
// {
//   totalLivros: 6,
//   segundaPrateleira: 1,
//   livros: [
//     "Dom Casmurro",
//     "O Hobbit",
//     "A Revolução dos Bichos",
//     "Harry Potter",
//     "O Pequeno Príncipe",
//     "It"
//   ]
// }


/* ========================================
   Q3 — CATEGORIAS DE PRODUTOS
   Um mercado registra as categorias dos
   produtos recebidos.
   Algumas categorias aparecem várias vezes.
   Crie a função organizarCategorias(categorias)
   que retorne um array com cada categoria
   aparecendo apenas uma vez.
   Preserve a ordem da primeira aparição.
*/

function organizarCategorias(categorias) {
  const resultado = [...new Set(categorias)];

  return resultado;
}

console.log(organizarCategorias([ "Limpeza", "Alimentos", "Bebidas", "Limpeza", "Higiene", "Bebidas" ]));
// Esperado: ["Limpeza", "Alimentos", "Bebidas", "Higiene"]