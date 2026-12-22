/* ========================================
B2 — DESAFIOS CRIATIVOS
Q1 — O LEILÃO RELÂMPAGO
Três pessoas participaram de um leilão.
Você recebe um array de lances neste formato:
{ nome: "Ana", valor: 150 }
REGRAS:
- Vence quem oferecer o maior valor.
- Se houver empate no maior valor, vence quem
  apareceu primeiro no array.
- Retorne o nome do vencedor e o valor do lance.
- Se não houver lances, retorne:
  { vencedor: "Sem lances", valor: 0 }
*/

function vencedorLeilao(lances) {
  if (lances.length === 0) {
    return { vencedor: "Sem lances", valor:0 };
  }
  let vencedor = null;

  for (let { nome, valor } of lances) {
    if (vencedor === null || valor > vencedor.valor) {
      vencedor = { vencedor:nome, valor };
    }
  }

  return vencedor
}

console.log(vencedorLeilao([ { nome: "Ana", valor: 150 },
{ nome: "Beto", valor: 200 }, { nome: "Caio", valor: 180 } ]));
// { vencedor: "Beto", valor: 200 }

console.log(vencedorLeilao([ { nome: "Ana", valor: 300 },
 { nome: "Beto", valor: 300 }, { nome: "Caio", valor: 250 } ]));
// { vencedor: "Ana", valor: 300 }

console.log(vencedorLeilao([]));
// { vencedor: "Sem lances", valor: 0 }

/* ========================================
Q2 — O ORGANIZADOR DE MENSAGENS
Um sistema recebe várias mensagens.
Cada mensagem deve ser organizada em grupos
de acordo com a primeira letra.
REGRAS:
- Considere apenas mensagens não vazias.
- Agrupe mensagens pela primeira letra,
  sem diferenciar maiúsculas e minúsculas.
- Preserve a escrita original das mensagens.
- Retorne um objeto em que cada propriedade
  representa uma letra e seu valor é um array
  com as mensagens correspondentes.
*/

function agruparMensagens(mensagens) {
  const grupos = {};

  for (let mensagem of mensagens) {
    if (mensagem.length === 0) continue;

    const letra = mensagem[0].toLowerCase();

    if (!grupos[letra]) {
      grupos[letra] = [];
    }

    grupos[letra].push(mensagem);
  }

  return grupos;
}

console.log(agruparMensagens([
"Olá", "Oi", "banana", "Bola", "abacaxi"
]));
// {
//   o: ["Olá", "Oi"],
//   b: ["banana", "Bola"],
//   a: ["abacaxi"]
// }

console.log(agruparMensagens(["Casa", "carro", "Dado"]));
// {
//   c: ["Casa", "carro"],
//   d: ["Dado"]
// }

/* ========================================
Q3 — A MISSÃO DOS ASTRONAUTAS
Uma equipe precisa escolher astronautas
para uma missão.
Cada candidato possui:
{ nome: "Lia", idade: 28, experiencia: 5 }
REGRAS:
- O candidato precisa ter pelo menos 25 anos.
- Precisa ter pelo menos 3 anos de experiência.
- Retorne apenas os candidatos aprovados.
- Preserve os objetos originais e a ordem de entrada.
*/

function selecionarAstronautas(candidatos) {
  let resultado = [];

  for (let candidato of candidatos) {
    if (candidato.idade >= 25 && candidato.experiencia >= 3) {
      resultado.push(candidato);
    }
  }

  return resultado;
}

console.log(selecionarAstronautas([
{ nome: "Lia", idade: 28, experiencia: 5 },
{ nome: "Noah", idade: 22, experiencia: 6 },
{ nome: "Eva", idade: 30, experiencia: 2 },
{ nome: "Ravi", idade: 26, experiencia: 4 }
]));
// [
//   { nome: "Lia", idade: 28, experiencia: 5 },
//   { nome: "Ravi", idade: 26, experiencia: 4 }
// ]

/* ========================================
Q4 — O SISTEMA DE REEMBOLSO
Uma empresa recebe solicitações de reembolso.
Cada solicitação possui:
{ funcionario: "Ana", valor: 100 }
REGRAS:
- Valores de até R$ 100 são aprovados.
- Valores acima de R$ 100 são recusados.
- Retorne a quantidade de aprovados.
- Retorne a quantidade de recusados.
- Retorne o valor total aprovado.
O retorno deve ser um objeto com:
aprovados, recusados e totalAprovado.
*/

function analisarReembolsos(solicitacoes) {
  const aprovados = solicitacoes.filter(p => p.valor <= 100);
  const recusados = solicitacoes.filter(p => p.valor > 100).length;
  const totalAprovado = aprovados.reduce((acc, p) => acc + p.valor ,0);

  return {
    aprovados: aprovados.length,
    recusados,
    totalAprovado
  }
}

console.log(analisarReembolsos([
{ funcionario: "Ana", valor: 80 },
{ funcionario: "Beto", valor: 150 },
{ funcionario: "Caio", valor: 100 },
{ funcionario: "Duda", valor: 50 }
]));
// { aprovados: 3, recusados: 1, totalAprovado: 230 }

console.log(analisarReembolsos([]));
// { aprovados: 0, recusados: 0, totalAprovado: 0 }