/* ========================================
B1 — DESAFIOS CRIATIVOS
Q1 — O ROBÔ PERDIDO
Um robô precisa atravessar um mapa seguindo
uma sequência de comandos:
- "N": sobe uma posição.
- "S": desce uma posição.
- "L": vai uma posição para a esquerda.
- "O": vai uma posição para a direita.
Ela deve retornar a posição final do robô
em um objeto com as propriedades x e y.
O robô começa na posição (0, 0).
Comandos desconhecidos devem ser ignorados.
*/

function localizarRobo(comandos) {
  let x = 0;
  let y = 0;

  for (let comando of comandos) {
    if (comando === "N") {
      x--;
    } else if (comando === "S") {
      x++;
    } else if (comando === "L") {
      y--;
    } else if (comando === "O") {
      y++;
    }
  }

  return {
    x,
    y
  }
}

console.log(localizarRobo(["N", "N", "O", "S"]));                   // { x: 1, y: 1 }
console.log(localizarRobo(["L", "L", "S", "S", "O"]));              // { x: -1, y: -2 }

/* ========================================
Q2 — O LOCUTOR APRESSADO
Um locutor recebeu uma frase e precisa descobrir
qual é a maior palavra pronunciada.
REGRAS:
- Retorne a palavra com maior quantidade de caracteres.
- Se houver empate, mantenha a primeira palavra.
- Considere as palavras separadas por espaços.
Retorne um objeto com:
palavra e tamanho.
*/

function encontrarMaiorPalavra(frase) {
  let palavra = "";
  let tamanho = palavra.length;
  const palavras = frase.trim().split(/\s+/);

  for (let word of palavras) {
    if (word.length > tamanho) {
      tamanho = word.length;
      palavra = word;
    }
  }

  return {
    palavra,
    tamanho
  }
}

console.log(encontrarMaiorPalavra("A nave chegou ao planeta desconhecido"));
// { palavra: "desconhecido", tamanho: 12 }
console.log(encontrarMaiorPalavra("sol lua mar"));
// { palavra: "sol", tamanho: 3 }

/* ========================================
Q3 — O CAMPEONATO DE CARTAS
Em um jogo, as cartas possuem valores numéricos.
A cada duas cartas de mesmo valor, o jogador
consegue formar um par.
Ela deve retornar:
- pares: quantidade de pares formados.
- sobraram: quantidade de cartas que não
  conseguiram formar pares.
Exemplo:
[2, 2, 3, 3, 3, 5]
Existem dois pares e duas cartas sobrando.
*/

function contarPares(cartas) {
  const frequencia = {};
  let pares = 0;
  let sobraram = 0;

  for (let carta of cartas) {
    if (!frequencia[carta]) {
      frequencia[carta] = 0;
    }

    frequencia[carta]++;
  }

  for (let valor in frequencia) {
    pares += Math.floor(frequencia[valor] / 2);
    sobraram += frequencia[valor] % 2;
  }

  return {
    pares,
    sobraram
  };
}

console.log(contarPares([2, 2, 3, 3, 3, 5]));
// { pares: 2, sobraram: 2 }

console.log(contarPares([7, 7, 7, 7, 7]));
// { pares: 2, sobraram: 1 }

console.log(contarPares([1, 4, 6]));
// { pares: 0, sobraram: 3 }

/* ========================================
Q4 — O COFRE DA EXPEDIÇÃO
Uma equipe está registrando entradas e saídas
de dinheiro durante uma expedição.
Cada operação possui este formato:
{ tipo: "ENTRADA", valor: 100 }
{ tipo: "SAIDA", valor: 30 }
REGRAS:
- ENTRADA aumenta o saldo.
- SAIDA diminui o saldo.
- Uma saída só pode acontecer se houver saldo
  suficiente.
- Operações desconhecidas devem ser ignoradas.
Retorne o saldo final.
*/

function calcularSaldo(operacoes) {
  let valorFinal = 0;

  for (let { tipo, valor } of operacoes) {
    if (tipo === "ENTRADA") {
      valorFinal += valor;
    } else if (tipo === "SAIDA" && valorFinal - valor >= 0) {
      valorFinal -= valor;
    }
  }

  return valorFinal;
}

console.log(calcularSaldo([{ tipo: "ENTRADA", valor: 100 },{ tipo: "SAIDA", valor: 30 },
{ tipo: "ENTRADA", valor: 50 },{ tipo: "SAIDA", valor: 200 }]));
// 120

console.log(calcularSaldo([{ tipo: "SAIDA", valor: 20 },
{ tipo: "ENTRADA", valor: 50 },{ tipo: "SAIDA", valor: 15 }]));
// 35