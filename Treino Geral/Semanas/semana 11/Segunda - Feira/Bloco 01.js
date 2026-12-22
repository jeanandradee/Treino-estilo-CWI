/* ========================================
   B1 — AQUECIMENTO PRÁTICO | CWI
   ========================================
   Q1 — LEILÃO DE ÚLTIMA HORA
   ========================================
Um sistema recebe lances de diferentes participantes.
Crie a função analisarLances(lances).
Cada lance possui:
{
  participante: "Lia",
  valor: 150
}
REGRAS:
- Um participante pode realizar vários lances.
- Considere somente o maior lance de cada participante.
- Lances menores ou iguais a zero devem ser ignorados.
- Retorne o participante com o maior lance válido.
- Se houver empate entre participantes diferentes,
  retorne "Empate".
- Se não houver lances válidos, retorne null.
*/

function analisarLances(lances) {
  let participantes = {};
  let maiorLance = 0;
  let vencedor = null;
  let empate = false;

  for (let { participante, valor } of lances) {
    if (valor <= 0) {
      continue;
    }

    if (participantes[participante] === undefined || valor > participantes[participante]) {
      participantes[participante] = valor;
    }
  }

  for (let participante in participantes) {
    if (participantes[participante] > maiorLance) {
      maiorLance = participantes[participante];
      vencedor = participante;
      empate = false;
    } else if (participantes[participante] === maiorLance) {
      empate = true;
    }
  }

  if (vencedor === null) {
    return null;
  }

  if (empate) {
    return "Empate";
  }

  return vencedor;
}

console.log(analisarLances([ { participante: "Lia", valor: 100 },
 { participante: "Noah", valor: 150 }, { participante: "Lia", valor: 200 }, { participante: "Bia", valor: 120 } ]));
// "Lia"

console.log(analisarLances([ { participante: "Lia", valor: 200 }, { participante: "Noah", valor: 200 } ]));
// "Empate"

console.log(analisarLances([]));
// null


/* ========================================
   Q2 — ORGANIZADOR DE PEÇAS
   ========================================
Uma fábrica recebe peças para inspeção.
Cada peça possui:
{
  codigo: "P01",
  tamanho: 25,
  prioridade: "alta"
}
REGRAS:
- Peças com tamanho maior que 50 são rejeitadas.
- Peças com tamanho menor ou igual a zero são rejeitadas.
- Peças aprovadas recebem pontos conforme a prioridade:
  "alta": 10 pontos
  "media": 5 pontos
  "baixa": 2 pontos
- Prioridades desconhecidas não recebem pontos,
  mas a peça continua aprovada se passar no tamanho.
- Retorne:
  {
    aprovadas: quantidade,
    rejeitadas: quantidade,
    pontos: soma dos pontos das peças aprovadas
  }
*/

function processarPecas(pecas) {
  let aprovadas = 0;
  let rejeitadas = 0;
  let pontos = 0;

  for (let { codigo, tamanho, prioridade } of pecas) {

    if (tamanho > 50 || tamanho <= 0) {
      rejeitadas++;
      continue;
    }

    aprovadas++;

    if (prioridade === "alta") {
      pontos += 10;
    } else if (prioridade === "media") {
      pontos += 5;
    } else if (prioridade === "baixa") {
      pontos += 2;
    }
  }

  return {
    aprovadas,
    rejeitadas,
    pontos
  };
}

console.log(processarPecas([ { codigo: "P01", tamanho: 25, prioridade: "alta" },
 { codigo: "P02", tamanho: 60, prioridade: "media" }, { codigo: "P03", tamanho: 40, prioridade: "baixa" },
 { codigo: "P04", tamanho: 50, prioridade: "media" } ]));
// { aprovadas: 3, rejeitadas: 1, pontos: 17 }

console.log(processarPecas([]));
// { aprovadas: 0, rejeitadas: 0, pontos: 0 }


/* ========================================
   Q3 — TROCA DE MOEDAS
   ========================================
Uma máquina precisa devolver um valor utilizando
a menor quantidade possível de moedas.
Moedas disponíveis:
10, 5, 2 e 1.
REGRAS:
- Utilize primeiro as moedas de maior valor.
- Retorne a quantidade de cada moeda utilizada.
- Retorne também a quantidade total de moedas.
- Valores negativos ou não inteiros devem retornar null.
- Valor zero deve retornar todas as quantidades zeradas.
*/

function trocarMoedas(valor) {
  if (valor < 0 || !Number.isInteger(valor)) {
    return null;
  }

  let moedas10 = 0;
  let moedas5 = 0;
  let moedas2 = 0;
  let moedas1 = 0;

  moedas10 = Math.floor(valor / 10);
  valor %= 10;

  moedas5 = Math.floor(valor / 5);
  valor %= 5;

  moedas2 = Math.floor(valor / 2);
  valor %= 2;

  moedas1 = valor;

  let total = moedas10 + moedas5 + moedas2 + moedas1;

  return {
    moedas10,
    moedas5,
    moedas2,
    moedas1,
    total
  };
}

console.log(trocarMoedas(28));
// { moedas10: 2, moedas5: 1, moedas2: 1, moedas1: 1, totalMoedas: 5 }
console.log(trocarMoedas(0));
// { moedas10: 0, moedas5: 0, moedas2: 0, moedas1: 0, totalMoedas: 0 }


/* ========================================
   Q4 — MONITORAMENTO DE TEMPERATURA
   ========================================
Um sistema recebe registros de temperatura de
diferentes sensores.
Cada registro possui:
{
  sensor: "S1",
  temperatura: 25
}
REGRAS:
- Ignore temperaturas menores que -50 ou maiores que 60.
- Considere os limites -50 e 60 como válidos.
- Calcule a maior temperatura.
- Calcule a menor temperatura.
- Calcule a média das temperaturas válidas.
- Retorne também a quantidade de registros válidos.
- Se não houver registros válidos, retorne null.
*/

function analisarTemperaturas(registros) {
  let maior = null;
  let menor = null;
  let soma = 0;
  let quantidade = 0;

  for (let { sensor, temperatura } of registros) {

    if (temperatura < -50 || temperatura > 60) {
      continue;
    }

    if (maior === null || temperatura > maior) {
      maior = temperatura;
    }

    if (menor === null || temperatura < menor) {
      menor = temperatura;
    }

    soma += temperatura;
    quantidade++;
  }

  if (quantidade === 0) {
    return null;
  }

  let media = soma / quantidade;

  return {
    maior,
    menor,
    media,
    quantidade
  };
}

console.log(analisarTemperaturas([
  { sensor: "S1", temperatura: 20 },
  { sensor: "S2", temperatura: 35 },
  { sensor: "S3", temperatura: -10 },
  { sensor: "S4", temperatura: 70 }
]));
// {
//   maior: 35,
//   menor: -10,
//   media: 15,
//   quantidade: 3
// }

console.log(analisarTemperaturas([]));
// null