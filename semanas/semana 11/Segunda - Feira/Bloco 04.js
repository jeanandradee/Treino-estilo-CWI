/* B4 — SIMULAÇÃO PRÁTICA | CWI
SEMANA DA SELETIVA
INSTRUÇÕES
- Implemente as três funções.
- Respeite todas as regras do enunciado.
- Não altere os formatos de retorno.
- Considere entradas vazias e situações de empate.
- Teste os exemplos e crie pelo menos um teste adicional por questão.
Q1 — CENTRAL DE EMERGÊNCIA
Uma central recebe uma sequência de ocorrências. Cada ocorrência possui:
{
  codigo: "A1",
  gravidade: 8,
  setor: "ELETRICA"
}
REGRAS:
- Cada ocorrência deve possuir código não vazio, setor não vazio e gravidade inteira entre 1 e 10.
- Códigos repetidos devem ser ignorados. Considere apenas o primeiro código válido.
- Ocorrências válidas devem ser separadas em três categorias:
  - "criticas": gravidade de 8 a 10.
  - "moderadas": gravidade de 4 a 7.
  - "leves": gravidade de 1 a 3.
- Cada categoria deve conter os códigos das ocorrências, na ordem em que foram recebidas.
- Identifique o setor com maior quantidade de ocorrências válidas.
- Em caso de empate entre setores, mantenha o primeiro setor que atingiu a maior quantidade.
- Se não houver ocorrências válidas, o setor prioritario deve ser "null".
RETORNE:
{
  criticas: [],
  moderadas: [],
  leves: [],
  setorPrioritario: null
}
*/

function organizarOcorrencias(ocorrencias) {
  let criticas = [];
  let moderadas = [];
  let leves = [];
  let maior = 0;
  let setorPrioritario = null;

  let codigos = [];
  let setores = {};

  for (let { codigo, gravidade, setor } of ocorrencias) {

    if (
      !codigo ||
      !codigo.trim ||
      codigo.trim() === "" ||
      !setor ||
      !setor.trim ||
      setor.trim() === "" ||
      !Number.isInteger(gravidade) ||
      gravidade < 1 ||
      gravidade > 10
    ) {
      continue;
    }

    if (codigos.includes(codigo)) {
      continue;
    }

    codigos.push(codigo);

    if (gravidade >= 8 && gravidade <= 10) {
      criticas.push(codigo);
    } else if (gravidade >= 4 && gravidade <= 7) {
      moderadas.push(codigo);
    } else if (gravidade >= 1 && gravidade <= 3) {
      leves.push(codigo);
    }

    if (!setores[setor]) {
      setores[setor] = 0;
    }

    setores[setor]++;

    if (setores[setor] > maior) {
      maior = setores[setor];
      setorPrioritario = setor;
    }
  }

  return {
    criticas,
    moderadas,
    leves,
    setorPrioritario
  };
}

console.log(organizarOcorrencias([
  { codigo: "A1", gravidade: 9, setor: "ELETRICA" },
  { codigo: "B2", gravidade: 5, setor: "HIDRAULICA" },
  { codigo: "C3", gravidade: 2, setor: "ELETRICA" },
  { codigo: "A1", gravidade: 10, setor: "MECANICA" },
  { codigo: "D4", gravidade: 8, setor: "HIDRAULICA" }
]));
// {
//   criticas: ["A1", "D4"],
//   moderadas: ["B2"],
//   leves: ["C3"],
//   setorPrioritario: "ELETRICA"
// }

console.log(organizarOcorrencias([]));
// {
//   criticas: [],
//   moderadas: [],
//   leves: [],
//   setorPrioritario: null
// }


/* Q2 — SIMULADOR DE ESTOQUE COM RESERVAS
Um sistema controla produtos disponíveis e reservas realizadas por clientes.
O estoque é um objeto em que cada chave representa um produto e seu valor representa a quantidade disponível.
Exemplo:
{
  teclado: 5,
  mouse: 3,
  monitor: 2
}
Cada reserva possui:
{
  cliente: "Ana",
  produto: "teclado",
  quantidade: 2
}
REGRAS:
- Uma reserva só pode ser atendida se o cliente e o produto forem strings não vazias.
- A quantidade deve ser um inteiro positivo.
- O produto precisa existir no estoque.
- A reserva só é aprovada se houver quantidade suficiente.
- Reservas aprovadas reduzem o estoque imediatamente.
- Reservas reprovadas não alteram o estoque.
- O sistema deve processar as reservas na ordem recebida.
- Clientes podem fazer mais de uma reserva.
- Retorne a quantidade de reservas aprovadas e reprovadas, além do estoque final.
RETORNE:
{
  aprovadas: 0,
  reprovadas: 0,
  estoqueFinal: {}
}
*/

function processarReservas(estoque, reservas) {
  let aprovadas = 0;
  let reprovadas = 0;

  let estoqueFinal = { ...estoque };

  for (let { cliente, produto, quantidade } of reservas) {

    if (
      typeof cliente !== "string" ||
      cliente.trim() === "" ||
      typeof produto !== "string" ||
      produto.trim() === "" ||
      !Number.isInteger(quantidade) ||
      quantidade <= 0
    ) {
      reprovadas++;
      continue;
    }

    if (!Object.hasOwn(estoqueFinal, produto)) {
      reprovadas++;
      continue;
    }

    if (estoqueFinal[produto] >= quantidade) {
      estoqueFinal[produto] -= quantidade;
      aprovadas++;
    } else {
      reprovadas++;
    }
  }

  return {
    aprovadas,
    reprovadas,
    estoqueFinal
  };
}

console.log(processarReservas(
  { teclado: 5, mouse: 3, monitor: 2 },
  [
    { cliente: "Ana", produto: "teclado", quantidade: 2 },
    { cliente: "Joao", produto: "mouse", quantidade: 4 },
    { cliente: "Ana", produto: "teclado", quantidade: 3 },
    { cliente: "Bia", produto: "monitor", quantidade: 1 }
  ]
));
// {
//   aprovadas: 3,
//   reprovadas: 1,
//   estoqueFinal: { teclado: 0, mouse: 3, monitor: 1 }
// }

console.log(processarReservas(
  { teclado: 2 },
  [
    { cliente: "", produto: "teclado", quantidade: 1 },
    { cliente: "Leo", produto: "teclado", quantidade: 0 },
    { cliente: "Mia", produto: "mouse", quantidade: 1 }
  ]
));
// {
//   aprovadas: 0,
//   reprovadas: 3,
//   estoqueFinal: { teclado: 2 }
// }


/* Q3 — MOTOR DE RESULTADOS DE TORNEIO
Um torneio registra partidas entre equipes.
Cada partida possui:
{
  equipeA: "AZUL",
  equipeB: "VERMELHO",
  golsA: 2,
  golsB: 1
}
REGRAS:
- Cada partida deve possuir equipes diferentes e nomes não vazios.
- Os gols devem ser números inteiros não negativos.
- Partidas inválidas devem ser ignoradas.
- Vitória vale 3 pontos.
- Empate vale 1 ponto para cada equipe.
- Derrota não pontua.
- Calcule também o saldo de gols de cada equipe.
- A classificação deve ser ordenada por:
  1. Maior pontuação.
  2. Maior saldo de gols.
- Em caso de empate nos dois critérios, mantenha a ordem em que a equipe apareceu pela primeira vez nas partidas válidas.
- Não crie equipes que não participaram de partidas válidas.
RETORNE:
Um array de objetos no formato:
[
  {
    equipe: "AZUL",
    pontos: 3,
    saldoGols: 1
  }
]
*/

function calcularClassificacao(partidas) {
  let classificacao = [];

  for (let { equipeA, equipeB, golsA, golsB } of partidas) {

    if (
      typeof equipeA !== "string" ||
      equipeA.trim() === "" ||
      typeof equipeB !== "string" ||
      equipeB.trim() === "" ||
      equipeA === equipeB ||
      !Number.isInteger(golsA) ||
      !Number.isInteger(golsB) ||
      golsA < 0 ||
      golsB < 0
    ) {
      continue;
    }

    let timeA = classificacao.find(time => time.equipe === equipeA);
    let timeB = classificacao.find(time => time.equipe === equipeB);

    if (!timeA) {
      timeA = {
        equipe: equipeA,
        pontos: 0,
        saldoGols: 0
      };

      classificacao.push(timeA);
    }

    if (!timeB) {
      timeB = {
        equipe: equipeB,
        pontos: 0,
        saldoGols: 0
      };

      classificacao.push(timeB);
    }

    timeA.saldoGols += golsA - golsB;
    timeB.saldoGols += golsB - golsA;

    if (golsA > golsB) {
      timeA.pontos += 3;
    } else if (golsB > golsA) {
      timeB.pontos += 3;
    } else {
      timeA.pontos += 1;
      timeB.pontos += 1;
    }
  }

  classificacao.sort((a, b) => {
    if (b.pontos !== a.pontos) {
      return b.pontos - a.pontos;
    }

    if (b.saldoGols !== a.saldoGols) {
      return b.saldoGols - a.saldoGols;
    }

    return 0;
  });

  return classificacao;
}


console.log(calcularClassificacao([
  { equipeA: "AZUL", equipeB: "VERMELHO", golsA: 2, golsB: 1 },
  { equipeA: "VERDE", equipeB: "AZUL", golsA: 0, golsB: 0 },
  { equipeA: "VERMELHO", equipeB: "VERDE", golsA: 3, golsB: 1 }
]));
// [
//   { equipe: "VERMELHO", pontos: 3, saldoGols: 1 },
//   { equipe: "AZUL", pontos: 4, saldoGols: 1 },
//   { equipe: "VERDE", pontos: 1, saldoGols: -2 }
// ]

console.log(calcularClassificacao([]));
// []
