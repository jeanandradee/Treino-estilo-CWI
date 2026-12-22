/* ========================================
   B3 — CAÇA-BUG | CWI
   ========================================
   INSTRUÇÕES:
   - Todos os códigos possuem erros.
   - Identifique e corrija os problemas.
   - Preserve a finalidade original.
   - Não reescreva tudo desnecessariamente.
   - Explique o motivo de cada correção.
   ========================================
   Q1 — CARTEIRA DIGITAL
   ========================================
Uma carteira digital registra operações de crédito
e débito.
A função deve processar as operações na ordem recebida.
REGRAS:
- "credito": adiciona o valor ao saldo.
- "debito": subtrai o valor somente se houver saldo.
- Valores negativos ou iguais a zero são ignorados.
- Operações desconhecidas são ignoradas.
- Retorne o saldo final.
*/

function processarCarteira(saldoInicial, operacoes) {
  let saldo = saldoInicial;

  for (let operacao of operacoes) {
    const { tipo, valor } = operacao;

    if (valor <= 0) {
      continue;
    }

    if (tipo === "credito") {
      saldo += valor;

    // CORREÇÃO:
    // Antes estava valor < saldo.
    // O correto é valor <= saldo, pois o débito
    // também pode ser igual ao saldo disponível.
    } else if (tipo === "debito" && valor <= saldo) {
      saldo -= valor;
    }
  }

  return saldo;
}

console.log(processarCarteira(100, [
  { tipo: "credito", valor: 50 },
  { tipo: "debito", valor: 100 }
]));
// Resultado: 50

console.log(processarCarteira(80, [
  { tipo: "debito", valor: 30 },
  { tipo: "debito", valor: 50 }
]));
// Resultado: 0


/* ========================================
   Q2 — ANALISADOR DE SEQUÊNCIA
   ========================================
Uma função recebe uma sequência numérica e deve
identificar quantos números são maiores que o
número imediatamente anterior.
REGRAS:
- O primeiro elemento não possui anterior.
- Considere somente comparações entre vizinhos.
- Retorne a quantidade de aumentos.
*/

function contarAumentos(numeros) {
  let aumentos = 0;

  // CORREÇÃO:
  // Antes estava i <= numeros.length.
  // O correto é i < numeros.length para não
  // ultrapassar o último índice do array.
  for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] > numeros[i - 1]) {
      aumentos++;
    }
  }

  return aumentos;
}

console.log(contarAumentos([2, 5, 3, 8, 9]));
// Resultado: 3
console.log(contarAumentos([10, 8, 6, 4]));
// Resultado: 0
console.log(contarAumentos([1, 2]));
// Resultado: 1


/* ========================================
   Q3 — RESERVA DE ESTOQUE
   ========================================
Uma loja recebe solicitações de retirada de produtos.
Cada solicitação possui:
{
  produto: "Teclado",
  quantidade: 3
}
O estoque é recebido em um objeto:
{
  Teclado: 10,
  Mouse: 5
}
REGRAS:
- Atenda a solicitação se houver quantidade suficiente.
- Solicitações não atendidas não alteram o estoque.
- As solicitações devem ser processadas na ordem recebida.
- Retorne o estoque atualizado.
- Quantidades menores ou iguais a zero devem ser ignoradas.
*/

function processarRetiradas(estoque, solicitacoes) {
  for (let solicitacao of solicitacoes) {
    const { produto, quantidade } = solicitacao;

    if (quantidade <= 0) {
      continue;
    }

    if (estoque[produto] >= quantidade) {

      // CORREÇÃO:
      // Antes estava estoque[produto] = quantidade.
      // Isso substituía o estoque pela quantidade retirada.
      // O correto é subtrair a quantidade solicitada
      // do estoque que já existe.
      estoque[produto] -= quantidade;
    }
  }

  return estoque;
}

console.log(processarRetiradas(
  { Teclado: 10, Mouse: 5 },
  [
    { produto: "Teclado", quantidade: 3 },
    { produto: "Mouse", quantidade: 2 },
    { produto: "Teclado", quantidade: 4 }
  ]
));
// Resultado:
// { Teclado: 3, Mouse: 3 }


/* ========================================
   Q4 — CLASSIFICADOR DE RESULTADOS
   ========================================
Uma competição registra o desempenho de participantes.
Cada participante possui:
{
  nome: "Lia",
  pontos: 85
}
REGRAS:
- 90 pontos ou mais: "ouro".
- De 70 até 89 pontos: "prata".
- Abaixo de 70 pontos: "bronze".
- Retorne um novo array de objetos contendo
  nome e classificacao.
- Não modifique o array original.
*/

function classificarResultados(participantes) {
  let resultado = [];

  for (let participante of participantes) {
    let classificacao;

    // CORREÇÃO:
    // Antes a primeira condição era pontos >= 70.
    // Isso classificava quem tinha 90 pontos ou mais
    // como ouro, mas também classificava quem tinha
    // entre 70 e 89 pontos como ouro.
    // Por isso, precisamos verificar ouro primeiro.
    if (participante.pontos >= 90) {
      classificacao = "ouro";

    // CORREÇÃO:
    // Agora verificamos se tem 70 pontos ou mais.
    // Como a condição de ouro já foi verificada,
    // aqui entram somente os participantes de 70 a 89.
    } else if (participante.pontos >= 70) {
      classificacao = "prata";

    } else {
      classificacao = "bronze";
    }

    resultado.push({
      nome: participante.nome,
      classificacao: classificacao
    });
  }

  return resultado;
}

console.log(classificarResultados([
  { nome: "Lia", pontos: 95 },
  { nome: "Noah", pontos: 80 },
  { nome: "Bia", pontos: 60 }
]));

// Resultado:
// [
//   { nome: "Lia", classificacao: "ouro" },
//   { nome: "Noah", classificacao: "prata" },
//   { nome: "Bia", classificacao: "bronze" }
// ]