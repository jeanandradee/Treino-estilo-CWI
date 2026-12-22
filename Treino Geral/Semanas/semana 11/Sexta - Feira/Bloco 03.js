/* ========================================
   B3 — CAÇA-BUG | CWI
   ========================================
   Todos os códigos possuem erros.
   Corrija sem reescrever desnecessariamente.
   Explique cada correção.
   ======================================== 
   Q1 — O CINEMA
   A função deve calcular o valor total dos ingressos.
   Cada ingresso possui:
   { preco: 20 }
   ======================================== */

function calcularCinema(ingressos) {
  let total = 0;

  for (let ingresso of ingressos) {
    // ERRO: estava substituindo o total pelo preço
    // de cada ingresso, em vez de acumular os valores.
    // CORREÇÃO: usar += para somar cada ingresso.
    total += ingresso.preco;
  }

  return total;
}

console.log(calcularCinema([ { preco: 20 }, { preco: 30 }, { preco: 15 } ]));    // 65


/* Q2 — A COMPETIÇÃO DE NATAÇÃO
   Cada atleta possui:
   { nome: "Lia", pontos: 20 }
   Retorne os nomes dos atletas com pelo menos
   15 pontos, preservando a ordem original.
   ======================================== */

function selecionarAtletas(atletas) {
  let aprovados = [];

  for (let atleta of atletas) {
    if (atleta.pontos >= 15) {
      // ERRO: estava substituindo o array por uma string.
      // CORREÇÃO: push() adiciona cada nome ao array,
      // preservando a ordem original.
      aprovados.push(atleta.nome);
    }
  }

  return aprovados;
}

console.log(selecionarAtletas([ { nome: "Lia", pontos: 20 }, { nome: "Ravi", pontos: 10 },
  { nome: "Noah", pontos: 15 } ]));  // ["Lia", "Noah"]


/* Q3 — O TRADUTOR
   A função recebe uma palavra e deve contar
   quantas vogais ela possui.
   Considere letras maiúsculas e minúsculas.
   ======================================== */

function contarVogais(palavra) {
  let quantidade = 0;

  for (let letra of palavra) {
    // ERRO: estava zerando o contador a cada letra.
    // CORREÇÃO: retirar essa atribuição de dentro do for.
    // O contador precisa acumular as vogais encontradas.

    if ("aeiou".includes(letra.toLowerCase())) {
      quantidade++;
    }
  }

  return quantidade;
}

console.log(contarVogais("Programacao"));       // 5


/* Q4 — O ESTOQUE DA LOJA
   O estoque é um objeto com produtos e quantidades.
   Exemplo:
   {
    arroz: 10,
    feijao: 8
   }
   Cada venda possui:
   { produto: "arroz", quantidade: 3 }
   Subtraia as vendas do estoque e retorne
   o estoque atualizado.
   ======================================== */

function atualizarEstoque(estoque, vendas) {
  for (let venda of vendas) {
    // ERRO: estava substituindo a quantidade do estoque
    // pela quantidade vendida.
    // CORREÇÃO: subtrair a venda da quantidade existente.
    estoque[venda.produto] -= venda.quantidade;
  }

  return estoque;
}

console.log(atualizarEstoque( { arroz: 10, feijao: 8 },
 [ { produto: "arroz", quantidade: 3 }, { produto: "feijao", quantidade: 2 } ] ));
// { arroz: 7, feijao: 6 }