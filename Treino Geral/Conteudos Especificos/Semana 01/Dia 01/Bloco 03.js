/* ========================================
   B3 — REFORÇO PRÁTICO | NÍVEL 3
   ========================================

   Q1 — REGISTRO DE ENTREGAS (JSON)

   Uma loja armazena suas entregas em formato JSON.

   Crie a função que:
   - Converta o JSON em array.
   - Calcule o valor total de todas as entregas.
   - Conte quantas entregas foram concluídas.
   - Retorne total e concluidas.
*/

function resumirEntregas(dados) {
  const obj = JSON.parse(dados);
  const total = obj.reduce((acc, d) => acc + d.valor ,0);
  const concluidas = obj.filter(d => d.entregue).length;

  return {
    total,
    concluidas
  };
}

console.log(resumirEntregas(
  '[{"cliente":"Ana","valor":45,"entregue":true},{"cliente":"Bruno","valor":30,"entregue":false},{"cliente":"Carlos","valor":25,"entregue":true}]'
)); // Esperado: { total: 100, concluidas: 2 }

console.log(resumirEntregas(
  '[{"cliente":"Maria","valor":50,"entregue":true},{"cliente":"João","valor":20,"entregue":true}]'
)); // Esperado: { total: 70, concluidas: 2 }

console.log(resumirEntregas(
  '[{"cliente":"Pedro","valor":100,"entregue":false}]'
)); // Esperado: { total: 100, concluidas: 0 }

console.log(resumirEntregas('[]')); 
// Esperado: { total: 0, concluidas: 0 }


/* ========================================
   Q2 — ORGANIZAÇÃO DE ESTOQUE (MATRIZ)
======================================== 
Um mercado organiza seus produtos por prateleira.
Cada linha da matriz representa uma prateleira.
Exemplo:
[
  ["Arroz", "Feijão"],
  ["Leite", "Suco", "Água"],
  ["Pão"]
]
Crie a função que:
- Conte quantos produtos existem no total.
- Identifique quantos produtos estão na
  terceira prateleira.
- Retorne todos os produtos em um único array.
Retorne:
{
  total: quantidade total,
  terceiraPrateleira: quantidade,
  produtos: array com todos os produtos
}
*/

function organizarEstoque(matriz) {
  const vetor = matriz.flat();
  const total = vetor.length;
  const terceiraPrateleira = matriz[2]?.length ?? 0;
  const produtos = [... new Set(vetor)];

  return {
    total,
    terceiraPrateleira,
    produtos
  };
}

console.log(organizarEstoque([ ["Arroz", "Feijão"], ["Leite", "Suco", "Água"], ["Pão"] ]));
// Esperado: { total: 6, terceiraPrateleira: 1, produtos: ["Arroz", "Feijão", "Leite", "Suco", "Água", "Pão"] }

console.log(organizarEstoque([ ["Café", "Açúcar"], ["Macarrão", "Farinha"] ]));
// Esperado: { total: 4, terceiraPrateleira: 0, produtos: ["Café", "Açúcar", "Macarrão", "Farinha"] }

console.log(organizarEstoque([ ["Banana", "Maçã", "Uva"], ["Laranja"], ["Melancia", "Mamão", "Abacaxi"] ]));
// Esperado: { total: 7, terceiraPrateleira: 3, produtos: ["Banana", "Maçã", "Uva", "Laranja", "Melancia", "Mamão", "Abacaxi"] }

console.log(organizarEstoque([]));
// Esperado: { total: 0, terceiraPrateleira: 0, produtos: [] }


/* ========================================
   Q3 — RESUMO DE COMPRAS (MAP + SET)
======================================== 
Um mercado registra as compras realizadas.
Cada registro possui:
{
  produto: "Arroz",
  quantidade: 2,
  cliente: "Ana"
}
Crie a função que:
- Use Map para somar as quantidades de cada produto.
- Use Set para guardar os clientes sem repetição.
- Converta o Map em objeto antes de retornar.
Retorne:
{
  produtos: objeto com o total por produto,
  clientes: array de clientes únicos
}
*/

function resumirCompras(registros) {
  const produtos = new Map();
  const clientes = new Set();

  registros.forEach(registro => {
    const produto = registro.produto;
    const quantidade = registro.quantidade;
    const cliente = registro.cliente;

    if (produtos.has(produto)) {
      produtos.set(
        produto,
        produtos.get(produto) + quantidade
      );
    } else {
      produtos.set(produto, quantidade);
    }

    clientes.add(cliente);
  });

  return {
    produtos: Object.fromEntries(produtos),
    clientes: [...clientes]
  };
}

console.log(resumirCompras([
  { produto: "Arroz", quantidade: 2, cliente: "Ana" },
  { produto: "Feijão", quantidade: 1, cliente: "Bruno" },
  { produto: "Arroz", quantidade: 3, cliente: "Ana" },
  { produto: "Leite", quantidade: 2, cliente: "Ana" },
  { produto: "Feijão", quantidade: 2, cliente: "Carla" }
]));
// Esperado:
// {
//   produtos: { Arroz: 5, Feijão: 3, Leite: 2 },
//   clientes: ["Ana", "Bruno", "Carla"]
// }


console.log(resumirCompras([
  { produto: "Café", quantidade: 2, cliente: "João" },
  { produto: "Café", quantidade: 4, cliente: "Maria" },
  { produto: "Açúcar", quantidade: 3, cliente: "João" }
]));
// Esperado:
// {
//   produtos: { Café: 6, Açúcar: 3 },
//   clientes: ["João", "Maria"]
// }


console.log(resumirCompras([
  { produto: "Pão", quantidade: 5, cliente: "Pedro" },
  { produto: "Leite", quantidade: 2, cliente: "Pedro" },
  { produto: "Queijo", quantidade: 1, cliente: "Pedro" }
]));
// Esperado:
// {
//   produtos: { Pão: 5, Leite: 2, Queijo: 1 },
//   clientes: ["Pedro"]
// }


console.log(resumirCompras([]));
// Esperado: { produtos: {}, clientes: [] }