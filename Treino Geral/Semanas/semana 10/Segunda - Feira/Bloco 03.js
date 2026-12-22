/* ========================================
   B3 — CAÇA-BUG
   ========================================

   Q1 — CLASSIFICADOR DE TRIÂNGULO

   O código deveria classificar um triângulo
   conforme o tamanho de seus três lados.

   REGRAS:
   - Se algum lado for menor ou igual a zero,
     retorne "invalido".
   - Se os três lados forem iguais,
     retorne "equilatero".
   - Se apenas dois lados forem iguais,
     retorne "isosceles".
   - Se todos forem diferentes,
     retorne "escaleno".

   Identifique e corrija os erros.

   ======================================== */

function classificarTriangulo(a, b, c) {

  // ERRO 1: A condição verificava apenas valores menores que zero.
  // O enunciado também considera zero inválido.
  if (a <= 0 || b <= 0 || c <= 0) {
    return "invalido";
  }

  if (a === b && b === c) {
    return "equilatero";

  // ERRO 2: A condição original tinha problemas com a precedência
  // do operador && e não verificava todas as combinações.
  // Basta verificar se algum par de lados é igual.
  } else if (a === b || a === c || b === c) {
    return "isosceles";

  } else {
    return "escaleno";
  }
}

console.log(classificarTriangulo(5, 5, 5));
// Esperado: "equilatero"

console.log(classificarTriangulo(5, 5, 3));
// Esperado: "isosceles"

console.log(classificarTriangulo(3, 5, 5));
// Esperado: "isosceles"

console.log(classificarTriangulo(3, 4, 5));
// Esperado: "escaleno"

console.log(classificarTriangulo(0, 4, 5));
// Esperado: "invalido"

console.log(classificarTriangulo(-2, 4, 5));
// Esperado: "invalido"


/* ========================================
   Q2 — CONTADOR DE OCORRÊNCIAS CONSECUTIVAS

   O código deveria retornar o maior número
   de repetições consecutivas de um mesmo
   caractere em uma string.

   Exemplo:
   "aaabbccccd" retorna 4.

   Identifique e corrija os erros.

   ======================================== */

function maiorSequencia(texto) {

  // ERRO 1: atual começava em zero.
  // Como estamos contando caracteres, a primeira ocorrência
  // de um caractere já vale 1.
  let atual = texto.length > 0 ? 1 : 0;

  let maior = atual;

  // Começamos no índice 1 porque comparamos
  // o caractere atual com o anterior.
  for (let i = 1; i < texto.length; i++) {

    if (texto[i] === texto[i - 1]) {
      atual++;

    } else {
      // ERRO 2: quando o caractere muda,
      // a nova sequência começa com 1, não com zero.
      atual = 1;
    }

    if (atual > maior) {
      maior = atual;
    }
  }

  return maior;
}

console.log(maiorSequencia("aaabbccccd"));
// Esperado: 4

console.log(maiorSequencia("abcde"));
// Esperado: 1

console.log(maiorSequencia("aaaa"));
// Esperado: 4

console.log(maiorSequencia(""));
// Esperado: 0

console.log(maiorSequencia("aabbbbaa"));
// Esperado: 4


/* ========================================
   Q3 — VALIDADOR DE FAIXA NUMÉRICA

   O código deveria verificar se todos os
   valores de um array estão dentro de uma
   faixa permitida, incluindo os limites.

   Retorne true se todos estiverem entre
   minimo e maximo, inclusive.

   Retorne false se algum valor estiver
   fora da faixa.

   Um array vazio deve retornar true.

   Identifique e corrija os erros.

   ======================================== */

function validarFaixa(numeros, minimo, maximo) {

  // ERRO 1: O índice não deve chegar até numeros.length.
  // O último índice válido é numeros.length - 1.
  // Usar <= fazia o código acessar uma posição inexistente.
  for (let i = 0; i < numeros.length; i++) {

    if (numeros[i] < minimo || numeros[i] > maximo) {
      return false;
    }
  }

  // ERRO 2: Se todos os números estiverem dentro da faixa,
  // precisamos retornar true, não false.
  // Isso também garante true para um array vazio.
  return true;
}

console.log(validarFaixa([2, 5, 8], 2, 8));
// Esperado: true

console.log(validarFaixa([2, 5, 9], 2, 8));
// Esperado: false

console.log(validarFaixa([-1, 5, 8], 0, 8));
// Esperado: false

console.log(validarFaixa([], 0, 10));
// Esperado: true

console.log(validarFaixa([5], 5, 5));
// Esperado: true


/* ========================================
   Q4 — CÁLCULO DE DESCONTO PROGRESSIVO

   O código deveria calcular o preço final
   de uma compra conforme o valor total.

   REGRAS:
   - Até 100: sem desconto.
   - Acima de 100 até 200: 10% de desconto.
   - Acima de 200: 20% de desconto.

   Retorne o valor final da compra.

   Identifique e corrija os erros.

   ======================================== */

function calcularDesconto(valor) {

  // ERRO 1: A condição original verificava valor >= 100
  // e aplicava 20% antes de verificar a faixa de 10%.
  // Isso fazia os valores de 100 até 200 receberem desconto errado.

  // Primeiro verificamos a faixa acima de 200.
  if (valor > 200) {
    return valor * 0.8;

  // ERRO 2: A condição correta é valor > 100.
  // Como a primeira condição já trata valores acima de 200,
  // aqui ficam os valores acima de 100 até 200.
  } else if (valor > 100) {
    return valor * 0.9;

  } else {
    return valor;
  }
}

console.log(calcularDesconto(80));
// Esperado: 80

console.log(calcularDesconto(100));
// Esperado: 100

console.log(calcularDesconto(150));
// Esperado: 135

console.log(calcularDesconto(200));
// Esperado: 180

console.log(calcularDesconto(250));
// Esperado: 200