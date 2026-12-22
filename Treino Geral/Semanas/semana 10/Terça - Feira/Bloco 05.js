/* ========================================
   B5 — DESAFIO FINAL INTEGRADO
   ========================================
   Q1 — PROCESSAMENTO DE OPERAÇÕES
   Um sistema financeiro recebe uma sequência de
   operações realizadas por diferentes usuários.
   Cada operação possui:
   - usuario
   - tipo ("credito" ou "debito")
   - valor
   - identificador
   O sistema começa com saldo zero para todos
   os usuários.
   Implemente a função processarOperacoes(operacoes).
   O sistema deve processar as operações na ordem
   em que aparecem no array.
   REGRAS:
   - Uma operação só é válida se possuir usuário
     e identificador não vazios, valor numérico
     maior que zero e tipo reconhecido.
   - Um identificador só pode ser utilizado uma vez
     em todo o processamento. Identificadores
     repetidos devem ser rejeitados.
   - Créditos aumentam o saldo do usuário.
   - Débitos diminuem o saldo, mas não podem deixar
     o saldo negativo.
   - Uma operação rejeitada não altera o saldo.
   - A validação de identificadores repetidos deve
     considerar todas as operações anteriores,
     inclusive as rejeitadas.
   Retorne um objeto contendo:
   - saldos: objeto com o saldo final de cada usuário
     que teve pelo menos uma operação válida.
   - aprovadas: quantidade de operações aprovadas.
   - rejeitadas: quantidade de operações rejeitadas.
   - totalMovimentado: soma dos valores de todas as
     operações aprovadas, tanto créditos quanto débitos.
   - usuarioMaiorSaldo: usuário com o maior saldo final.
     Em caso de empate, escolha o primeiro usuário
     que atingiu aquele saldo durante o processamento.
   Se nenhum usuário possuir operação aprovada,
   usuarioMaiorSaldo deve ser null.
   ======================================== */

function processarOperacoes(operacoes) {
  let saldos = {};
  let identificadores = [];
  let aprovadas = 0;
  let rejeitadas = 0;
  let totalMovimentado = 0;
  let usuarioMaiorSaldo = null;
  let maiorSaldo = -Infinity;

  for (let i = 0; i < operacoes.length; i++) {
    let operacao = operacoes[i];

    if (
      typeof operacao.usuario !== "string" ||
      operacao.usuario.trim() === "" ||
      typeof operacao.identificador !== "string" ||
      operacao.identificador.trim() === "" ||
      typeof operacao.valor !== "number" ||
      !Number.isFinite(operacao.valor) ||
      operacao.valor <= 0 ||
      (operacao.tipo !== "credito" &&
       operacao.tipo !== "debito")
    ) {
      rejeitadas++;
      continue;
    }

    if (identificadores.includes(operacao.identificador)) {
      rejeitadas++;
      continue;
    }

    identificadores.push(operacao.identificador);

    if (saldos[operacao.usuario] === undefined) {
      saldos[operacao.usuario] = 0;
    }

    if (operacao.tipo === "debito") {

      if (saldos[operacao.usuario] < operacao.valor) {
        rejeitadas++;
        continue;
      }

      saldos[operacao.usuario] -= operacao.valor;

    } else {

      saldos[operacao.usuario] += operacao.valor;
    }

    aprovadas++;

    totalMovimentado += operacao.valor;

    if (saldos[operacao.usuario] > maiorSaldo) {
      maiorSaldo = saldos[operacao.usuario];
      usuarioMaiorSaldo = operacao.usuario;
    }
  }

  return {
    saldos,
    aprovadas,
    rejeitadas,
    totalMovimentado,
    usuarioMaiorSaldo
  };
}

console.log(processarOperacoes([
  { usuario: "Ana", tipo: "credito", valor: 100, identificador: "A1" },
  { usuario: "Bruno", tipo: "credito", valor: 80, identificador: "B1" },
  { usuario: "Ana", tipo: "debito", valor: 30, identificador: "A2" },
  { usuario: "Bruno", tipo: "debito", valor: 100, identificador: "B2" },
  { usuario: "Carlos", tipo: "credito", valor: 50, identificador: "C1" },
  { usuario: "Ana", tipo: "credito", valor: 100, identificador: "A1" },
  { usuario: "Carlos", tipo: "debito", valor: 20, identificador: "C2" }
]));

// Esperado:
// {
//   saldos: {
//     Ana: 70,
//     Bruno: 80,
//     Carlos: 30
//   },
//   aprovadas: 5,
//   rejeitadas: 2,
//   totalMovimentado: 380,
//   usuarioMaiorSaldo: "Bruno"
// }


console.log(processarOperacoes([]));

// Esperado:
// {
//   saldos: {},
//   aprovadas: 0,
//   rejeitadas: 0,
//   totalMovimentado: 0,
//   usuarioMaiorSaldo: null
// }
