/* ========================================
   B2 — DESAFIOS CWI
   ========================================
   Q1 — PRIMEIRO ELEMENTO NÃO REPETIDO
   Crie uma função primeiroNaoRepetido(texto).
   A função recebe uma string e deve retornar
   o primeiro caractere que aparece apenas
   uma vez no texto.
   REGRAS:
   - Considere letras maiúsculas e minúsculas
     como iguais.
   - Retorne o caractere na sua forma original.
   - Se todos os caracteres se repetirem,
     retorne null.
   - Considere espaços como caracteres válidos.
   ======================================== */

function primeiroNaoRepetido(texto) {
  let contagem = {};

  for (let caractere of texto) {
    let letra = caractere.toLowerCase();

    contagem[letra] = (contagem[letra] || 0) + 1;
  }

  for (let caractere of texto) {
    if (contagem[caractere.toLowerCase()] === 1) {
      return caractere;
    }
  }

  return null;
}

console.log(primeiroNaoRepetido("abacabad"));       // Esperado: "c"
console.log(primeiroNaoRepetido("aabbcc"));         // Esperado: null
console.log(primeiroNaoRepetido("JavaScript"));     // Esperado: "J"
console.log(primeiroNaoRepetido("A a"));            // Esperado: " "
console.log(primeiroNaoRepetido(""));               // Esperado: null


/* ========================================
   Q2 — COMPACTAÇÃO DE SEQUÊNCIA NUMÉRICA
   Crie uma função compactarSequencia(numeros).
   A função recebe um array de números inteiros
   ordenados em ordem crescente ou igual.
   Retorne um novo array contendo cada número
   apenas uma vez, mantendo a ordem original.
   REGRAS:
   - Não utilize Set.
   - Não modifique o array recebido.
   - O array pode estar vazio.
   - Valores negativos também são permitidos.
   ======================================== */

function compactarSequencia(numeros) {
  let vistos = [];

  for (let num of numeros) {
    if (!vistos.includes(num)) {
      vistos.push(num);
    }
  }

  return vistos;
}

console.log(compactarSequencia([1, 1, 2, 2, 2, 3, 4, 4]));   // Esperado: [1, 2, 3, 4]
console.log(compactarSequencia([-3, -3, -1, 0, 0, 5]));      // Esperado: [-3, -1, 0, 5]
console.log(compactarSequencia([7, 7, 7, 7]));               // Esperado: [7]
console.log(compactarSequencia([]));                         // Esperado: []
console.log(compactarSequencia([1, 2, 3, 4]));               // Esperado: [1, 2, 3, 4]


/* ========================================
   Q3 — DECOMPOSIÇÃO DE VALOR
   Crie uma função decomporValor(valor).
   A função recebe um número inteiro positivo
   e deve retornar um objeto contendo:
   - quantidadeCentenas
   - quantidadeDezenas
   - quantidadeUnidades
   Cada propriedade representa a quantidade
   de notas ou unidades necessárias para
   decompor o valor utilizando:
   - 100
   - 10
   - 1
   REGRAS:
   - Utilize divisão e resto (%).
   - Não transforme o número em string.
   - Não utilize métodos de arrays.
   - O valor será um inteiro positivo ou zero.
   ======================================== */

function decomporValor(valor) {
  let quantidadeCentenas = Math.floor(valor / 100);

  valor = valor % 100;

  let quantidadeDezenas = Math.floor(valor / 10);

  valor = valor % 10;

  let quantidadeUnidades = valor;

  return {
    quantidadeCentenas,
    quantidadeDezenas,
    quantidadeUnidades
  };
}

console.log(decomporValor(347));    // Esperado: { quantidadeCentenas: 3, quantidadeDezenas: 4, quantidadeUnidades: 7 }
console.log(decomporValor(500));    // Esperado: { quantidadeCentenas: 5, quantidadeDezenas: 0, quantidadeUnidades: 0 }
console.log(decomporValor(9));      // Esperado: { quantidadeCentenas: 0, quantidadeDezenas: 0, quantidadeUnidades: 9 }
console.log(decomporValor(120));    // Esperado: { quantidadeCentenas: 1, quantidadeDezenas: 2, quantidadeUnidades: 0 }
console.log(decomporValor(0));      // Esperado: { quantidadeCentenas: 0, quantidadeDezenas: 0, quantidadeUnidades: 0 }


/* ========================================
   Q4 — ANALISADOR DE PLACAR
   Crie uma função analisarPlacar(partidas).
   A função recebe um array de objetos.
   Cada objeto representa uma partida e possui:
   - time: nome do time.
   - golsMarcados: quantidade de gols feitos.
   - golsSofridos: quantidade de gols recebidos.
   Retorne um objeto contendo:
   - vitorias: quantidade de partidas vencidas.
   - empates: quantidade de partidas empatadas.
   - derrotas: quantidade de partidas perdidas.
   - golsMarcados: total de gols marcados.
   - golsSofridos: total de gols sofridos.
   - saldoGols: gols marcados menos gols sofridos.
   REGRAS:
   - Vitória: golsMarcados > golsSofridos.
   - Empate: golsMarcados === golsSofridos.
   - Derrota: golsMarcados < golsSofridos.
   - Não modifique o array original.
   - Se não houver partidas, retorne todos
     os valores como zero.
   ======================================== */

function analisarPlacar(partidas) {
  let vitorias = 0;
  let empates = 0;
  let derrotas = 0;
  let golsPro = 0;
  let golsContra = 0;
  let saldoGols = 0;

  for (let { golsMarcados, golsSofridos } of partidas) {
    golsPro += golsMarcados;
    golsContra += golsSofridos;
    saldoGols += golsMarcados - golsSofridos;

    if (golsMarcados > golsSofridos) {
      vitorias ++;
    } else if (golsSofridos === golsMarcados) {
      empates ++;
    } else {
      derrotas ++;
    }
  }

  return {
    vitorias,
    empates,
    derrotas,
    golsMarcados:golsPro,
    golsSofridos:golsContra,
    saldoGols
  }
}

console.log(analisarPlacar([ { time: "A", golsMarcados: 3, golsSofridos: 1 },
 { time: "B", golsMarcados: 2, golsSofridos: 2 }, { time: "C", golsMarcados: 0, golsSofridos: 2 },
 { time: "D", golsMarcados: 4, golsSofridos: 1 } ]));
// Esperado: { vitorias: 2, empates: 1, derrotas: 1, golsMarcados: 9, golsSofridos: 6, saldoGols: 3 }

console.log(analisarPlacar([ { time: "A", golsMarcados: 0, golsSofridos: 0 },
 { time: "B", golsMarcados: 1, golsSofridos: 3 } ]));
// Esperado: { vitorias: 0, empates: 1, derrotas: 1, golsMarcados: 1, golsSofridos: 3, saldoGols: -2 }

console.log(analisarPlacar([]));
// Esperado: { vitorias: 0, empates: 0, derrotas: 0, golsMarcados: 0, golsSofridos: 0, saldoGols: 0 }