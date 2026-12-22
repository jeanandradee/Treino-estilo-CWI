/* ========================================
   B5 — DESAFIO FINAL INTEGRADO | CWI
   ========================================
   Q1 — PROCESSAMENTO DE PEDIDO
   ========================================
Crie uma função processarPedido(valor, quantidade, cupom, entrega).
A função recebe:
- valor: preço unitário do produto (string).
- quantidade: quantidade de produtos (string).
- cupom: indica se o cliente possui cupom ("sim" ou "nao").
- entrega: indica o tipo de entrega ("normal" ou "expressa").
REGRAS:
1. Converta valor e quantidade para números.
2. Calcule o subtotal:
   preço unitário × quantidade.
3. Se o cliente possuir cupom:
   - Aplique 15% de desconto no subtotal.
4. Após o desconto:
   - Se o valor final for maior ou igual a 200,
     aplique mais 10% de desconto.
   - Caso contrário, não aplique desconto adicional.
5. Calcule a entrega:
   - "normal": R$ 12.
   - "expressa": R$ 25.
6. Se o valor dos produtos após os descontos
   for maior ou igual a 250, a entrega será grátis.
7. Retorne um objeto contendo:
   - subtotal
   - desconto
   - entrega
   - total
O campo desconto deve representar a soma
dos descontos concedidos em dinheiro.
O campo total deve representar o valor final,
incluindo a entrega.
*/

function processarPedido(valor, quantidade, cupom, entrega) {
  const precoUnitario = Number(valor);
  const qtd = Number(quantidade);

  const subtotal = precoUnitario * qtd;
  let valorProdutos = subtotal;

  if (cupom === "sim") {
    valorProdutos *= 0.85;
  }

  if (valorProdutos >= 200) {
    valorProdutos *= 0.9;
  }

  const desconto = Number((subtotal - valorProdutos).toFixed(2));

  let valorEntrega = 0;

  if (valorProdutos < 250) {
    if (entrega === "normal") {
      valorEntrega = 12;
    } else if (entrega === "expressa") {
      valorEntrega = 25;
    }
  }

  const total = Number((valorProdutos + valorEntrega).toFixed(2));

  return {
    subtotal,
    desconto,
    entrega: valorEntrega,
    total,
  };
}

console.log(processarPedido("50", "2", "sim", "normal"));
// Esperado:
// {
//   subtotal: 100,
//   desconto: 15,
//   entrega: 12,
//   total: 97
// }

console.log(processarPedido("100", "3", "nao", "expressa"));
// Esperado:
// {
//   subtotal: 300,
//   desconto: 30,
//   entrega: 0,
//   total: 270
// }

console.log(processarPedido("80", "3", "sim", "normal"));
// Esperado:
// {
//   subtotal: 240,
//   desconto: 66,
//   entrega: 0,
//   total: 174
// }

console.log(processarPedido("40", "2", "nao", "normal"));
// Esperado:
// {
//   subtotal: 80,
//   desconto: 0,
//   entrega: 12,
//   total: 92
// }