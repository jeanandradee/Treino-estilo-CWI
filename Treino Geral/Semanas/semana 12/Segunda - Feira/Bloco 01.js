/* ========================================
   B1 — CONSTRUÇÃO DE LÓGICA | CWI
   ========================================
   Q1 — A CORRIDA DE FOGUETES
   Dois foguetes participaram de uma corrida.
   Cada um realizou várias tentativas.
   Receba:
   {
     nome: "Águia",
     tempos: [12, 10, 15]
   }
   A função deve:
   - Encontrar o menor tempo de cada foguete.
   - Identificar o vencedor (menor tempo).
   - Em caso de empate, retornar "Empate".
   Retorne:
   {
     vencedor: nome ou "Empate",
     melhorTempo: menor tempo da corrida
   }
======================================== */

function corridaFoguetes(fogueteA, fogueteB) {
  let vencedor = "Empate";
  let menorTempo = null;

  let menorTempoA = Math.min(...fogueteA.tempos);
  let menorTempoB = Math.min(...fogueteB.tempos);

  menorTempo = Math.min(menorTempoA, menorTempoB);

  if (menorTempoA < menorTempoB) {
    vencedor = fogueteA.nome;
  } else if (menorTempoB < menorTempoA) {
    vencedor = fogueteB.nome;
  }

  return {
    vencedor,
    melhorTempo: menorTempo
  };
}

console.log(corridaFoguetes( { nome: "Águia", tempos: [12, 10, 15] }, { nome: "Falcão", tempos: [11, 13, 14] } ));
// { vencedor: "Águia", melhorTempo: 10 }

console.log(corridaFoguetes( { nome: "Águia", tempos: [10, 12] }, { nome: "Falcão", tempos: [13, 10] } ));
// { vencedor: "Empate", melhorTempo: 10 }


/* ========================================
   Q2 — A BIBLIOTECA MISTERIOSA
   Uma biblioteca recebeu uma lista de livros.
   Cada livro possui:
   { titulo: "O Código", paginas: 120 }
   A função deve:
   - Calcular o total de páginas.
   - Contar quantos livros possuem mais de 100 páginas.
   - Encontrar o título do livro com mais páginas.
   - Em caso de empate, manter o primeiro.
   Retorne:
   {
     totalPaginas: número,
     livrosGrandes: número,
     maiorLivro: título ou null
   }
======================================== */

function analisarBiblioteca(livros) {
  const totalPaginas = livros.reduce((acc, l) => acc + l.paginas ,0);
  const livrosGrandes = livros.filter(l => l.paginas > 100).length;
  const maiorLivro = livros.length === 0 ? null 
    : livros.reduce((atual, proximo) => {
      return atual.paginas > proximo.paginas
        ? atual 
        : proximo;
    }).titulo;

  return {
    totalPaginas,
    livrosGrandes,
    maiorLivro
  };
}

console.log(analisarBiblioteca([ { titulo: "O Código", paginas: 120 }, { titulo: "A Jornada", paginas: 80 },
 { titulo: "O Universo", paginas: 200 }, { titulo: "A Ilha", paginas: 150 } ]));
// { totalPaginas: 550, livrosGrandes: 3, maiorLivro: "O Universo" }

console.log(analisarBiblioteca([]));
// { totalPaginas: 0, livrosGrandes: 0, maiorLivro: null }


/* ========================================
   Q3 — O COFRE DOS PIRATAS
   Um grupo de piratas encontrou várias moedas.
   Cada baú possui:
   {
     pirata: "Ravi",
     moedas: [10, 5, 20]
   }
   A função deve:
   - Calcular quantas moedas existem no total.
   - Calcular o valor total das moedas.
   - Identificar qual pirata encontrou mais dinheiro.
   - Em caso de empate, manter o primeiro.
   Retorne:
   {
     quantidadeMoedas: número,
     valorTotal: número,
     destaque: nome ou null
   }
======================================== */

function analisarTesouro(baus) {
  const quantidadeMoedas = baus.reduce((acc, b) => acc + b.moedas.length ,0);
  const valorTotal = baus.reduce((acc, b) => {
    let somaMoeda = b.moedas.reduce((acc, m) => acc + m ,0);
    acc += somaMoeda;
    return acc;
  },0);

  let destaque = null;
  let maiorValor = -1;

  for (let b of baus) {
    let somaMoeda = b.moedas.reduce((acc, m) => acc + m, 0);

    if (somaMoeda > maiorValor) {
      maiorValor = somaMoeda;
      destaque = b.pirata;
    }
  }

  return {
    quantidadeMoedas,
    valorTotal,
    destaque
  };
}

console.log(analisarTesouro([ { pirata: "Ravi", moedas: [10, 5, 20] }, 
 { pirata: "Lia", moedas: [50, 10] }, { pirata: "Noah", moedas: [5, 5, 5] } ]));
// { quantidadeMoedas: 8, valorTotal: 110, destaque: "Lia" }

console.log(analisarTesouro([]));
// { quantidadeMoedas: 0, valorTotal: 0, destaque: null }