/* ========================================
   Q1 — CÁLCULO DE TROCO
   ========================================
   Um sistema de caixa precisa calcular o troco
   de uma compra.
   A função recebe:
   - valorCompra
   - valorPago
   Os dois valores chegam como strings.
   Retorne o troco numérico.
   REGRAS:
   - Converta os valores antes do cálculo.
   - Se o valor pago for menor que a compra,
     retorne -1.
   - Se os valores forem iguais, retorne 0.
   ======================================== */

function calcularTroco(valorCompra, valorPago) {
  valorCompra = Number(valorCompra);
  valorPago = Number(valorPago);

  return valorPago < valorCompra ? -1 
    : valorCompra === valorPago ? 0 : valorPago - valorCompra;
}

console.log(calcularTroco("35", "50"));         // Esperado: 15
console.log(calcularTroco("80", "80"));         // Esperado: 0
console.log(calcularTroco("100", "70"));        // Esperado: -1


/* ========================================
   Q2 — AJUSTE DE PONTUAÇÃO
   ========================================
   Um sistema atualiza a pontuação de um jogador.
   A função recebe:
   - pontuacao
   - vitorias
   - derrotas
   - multiplicador
   Calcule a pontuação seguindo esta ordem:
   1. Adicione 8 pontos por vitória.
   2. Subtraia 5 pontos por derrota.
   3. Multiplique o resultado pelo multiplicador.
   4. Adicione 2 pontos de participação.
   Retorne a pontuação final.
   REGRAS:
   - Utilize uma variável para controlar a pontuação.
   - Utilize operadores de atribuição abreviada.
   - Respeite a ordem das operações.
   ======================================== */

function atualizarPontuacao(pontuacao, vitorias, derrotas, multiplicador) {
  let pontuacaoFinal = pontuacao;

  pontuacaoFinal += vitorias * 8;
  pontuacaoFinal -= derrotas * 5;
  pontuacaoFinal *= multiplicador;
  pontuacaoFinal += 2;

  return pontuacaoFinal;
}

console.log(atualizarPontuacao(10, 3, 1, 2)); // Esperado: 60
console.log(atualizarPontuacao(0, 0, 2, 3)); // Esperado: -28
console.log(atualizarPontuacao(5, 1, 0, 1)); // Esperado: 15


/* ========================================
   Q3 — COMPARAÇÃO DE VALORES
   ========================================
   Um sistema recebe dois valores numéricos
   representados como texto.
   A função recebe:
   - nomeA
   - nomeB
   - valorA
   - valorB
   Retorne:
   - nomeA, caso o primeiro valor seja maior;
   - nomeB, caso o segundo valor seja maior;
   - "Empate", caso os valores sejam iguais.
   REGRAS:
   - Os valores chegam como strings.
   - Converta os valores antes da comparação.
   - Utilize o operador ternário.
   ======================================== */

function compararValores(nomeA, nomeB, valorA, valorB) {
  return Number(valorA) > Number(valorB) ? nomeA 
  : Number(valorB) > Number(valorA) ? nomeB : "Empate";
}

console.log(compararValores("Ana", "Bia", "15", "10")); // Esperado: "Ana"
console.log(compararValores("Carlos", "Duda", "8", "20")); // Esperado: "Duda"
console.log(compararValores("João", "Pedro", "12", "12")); // Esperado: "Empate"


/* ========================================
   Q4 — CÁLCULO DE COMPRA
   ========================================
   Uma loja calcula o valor final de uma compra.
   A função recebe:
   - preco
   - quantidade
   - desconto
   - freteGratis
   O cálculo deve seguir esta ordem:
   1. Multiplique o preço pela quantidade.
   2. Se o valor da compra for pelo menos 100,
      aplique o desconto informado.
   3. Se freteGratis for false, adicione 15
      ao valor final.
   4. Retorne o valor final.
   REGRAS:
   - O desconto é um valor fixo, não percentual.
   - Utilize uma variável para controlar o total.
   - Utilize uma condição ternária para o frete.
   - Não aplique desconto quando a compra
     for inferior a 100.
   ======================================== */

function calcularCompra(preco, quantidade, desconto, freteGratis) {
  let valorFinal = preco * quantidade;

  if (valorFinal >= 100) {
    valorFinal -= desconto;
  }

  valorFinal += freteGratis ? 0 : 15;

  return valorFinal;
}

console.log(calcularCompra(30, 4, 20, true));       // Esperado : 100
console.log(calcularCompra(20, 2, 10, false));      // Esperado : 55
console.log(calcularCompra(50, 3, 25, false));      // Esperado : 140
console.log(calcularCompra(15, 2, 5, true));        // Esperado : 30