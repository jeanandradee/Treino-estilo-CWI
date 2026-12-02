/* ========================================
   B3 — CAÇA-BUG | CWI
   ========================================
   INSTRUÇÕES:
   Todos os códigos abaixo possuem erros.
   Identifique e corrija os problemas.
   Preserve a finalidade original de cada função.
   Não reescreva tudo desnecessariamente.
   ========================================
   Q1 — CÁLCULO DE MÉDIA
   ========================================
   A função deve calcular a média de três notas.
   Se a média for maior ou igual a 7, retorna
   "Aprovado". Caso contrário, retorna "Reprovado".
*/

function verificarMedia(nota1, nota2, nota3) {
  // ERRO: Sem parênteses, "/" é avaliado antes de "+", dividindo só nota3 por 3.
  const media = (nota1 + nota2 + nota3) / 3;

  // ERRO: ">" exclui a média exatamente igual a 7; o enunciado pede "maior ou igual a 7" (">=").
  if (media >= 7) {
    return "Aprovado";
  }

  return "Reprovado";
}

console.log(verificarMedia(7, 7, 7));       // Esperado: "Aprovado"
console.log(verificarMedia(6, 7, 8));       // Esperado: "Aprovado"
console.log(verificarMedia(4, 5, 6));       // Esperado: "Reprovado"


/* ========================================
   Q2 — ATUALIZAÇÃO DE SALDO
   ========================================
   A função recebe um saldo e uma operação.
   Se o tipo for "credito", adiciona o valor.
   Se for "debito", subtrai o valor.
   Caso o débito ultrapasse o saldo disponível,
   o saldo deve permanecer inalterado.
*/

function atualizarSaldo(saldo, tipo, valor) {
  if (tipo === "credito") {
    // ERRO: "saldo =+ valor" atribui o número positivo de "valor" (unário "+"), sobrescrevendo o saldo em vez de somar ("+=").
    saldo += valor;
  } else if (tipo === "debito" && valor <= saldo) {
    saldo -= valor;
  }

  return saldo;
}

console.log(atualizarSaldo(100, "credito", 50));        // Esperado: 150
console.log(atualizarSaldo(100, "debito", 30));         // Esperado: 70
console.log(atualizarSaldo(100, "debito", 150));        // Esperado: 100


/* ========================================
   Q3 — CONTAGEM DE CARACTERES
   ========================================
   A função deve contar quantas letras "A"
   existem em um texto.
   A contagem deve ignorar diferenças entre
   letras maiúsculas e minúsculas.
*/

function contarLetraA(texto) {
  let quantidade = 0;

  // ERRO: "<=" vai até o índice igual a texto.length (que é undefined), causando erro ao chamar .toUpperCase().
  for (let i = 0; i < texto.length; i++) {
    if (texto[i].toUpperCase() === "A") {
      quantidade++;
    }
  }

  return quantidade;
}

console.log(contarLetraA("Abacate"));       // Esperado: 3
console.log(contarLetraA("BANANA"));        // Esperado: 3
console.log(contarLetraA("teste"));         // Esperado: 0


/* ========================================
   Q4 — CÁLCULO DE DESCONTO
   ========================================
   A função recebe o valor de uma compra.
   Regras:
- Compras de pelo menos 100 recebem 10% de desconto.
- Compras abaixo de 100 não recebem desconto.
- Retorne o valor final.
*/

function aplicarDesconto(valor) {
  if (valor >= 100) {
    // ERRO: "valor *= 10 / 100" deixa o valor com apenas 10% do original; para 10% de desconto, multiplica-se por 0.9 (ou 1 - 0.1).
    valor *= 0.9;
  }

  return valor;
}

console.log(aplicarDesconto(200));      // Esperado: 180
console.log(aplicarDesconto(100));      // Esperado: 90
console.log(aplicarDesconto(80));       // Esperado: 80