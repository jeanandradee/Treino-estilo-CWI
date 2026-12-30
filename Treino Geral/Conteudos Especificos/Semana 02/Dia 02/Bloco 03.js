/* ========================================
   B3 — DESAFIO INTEGRADO | CWI
   ========================================
   Q1 — TORNEIO DE PONTUAÇÃO
   Um torneio registra os resultados de vários
   participantes.
   Cada registro possui:
   {
     nome: "Ana",
     pontos: 120,
     status: "ativo"
   }
   REGRAS:
   - Considere apenas participantes ativos.
   - Some os pontos de cada participante.
   - Um participante pode aparecer várias vezes.
   - Identifique o participante com maior pontuação.
   - Em caso de empate, mantenha o primeiro participante
     que atingiu a maior pontuação total.
   Retorne:
   {
     pontuacoes: { ... },
     destaque: nome do participante ou null
   }
*/

function resumirTorneio(registros) {
  const pontuacoes = {};

  for (const registro of registros) {
    if (registro.status === "ativo") {
      const nome = registro.nome;

      if (pontuacoes[nome] === undefined) {
        pontuacoes[nome] = 0;
      }

      pontuacoes[nome] += registro.pontos;
    }
  }

  let destaque = null;
  let maiorPontuacao = -1;

  for (const nome in pontuacoes) {
    if (pontuacoes[nome] > maiorPontuacao) {
      maiorPontuacao = pontuacoes[nome];
      destaque = nome;
    }
  }

  return {
    pontuacoes,
    destaque
  };
}

console.log(resumirTorneio([
  { nome: "Ana", pontos: 100, status: "ativo" },
  { nome: "Rafa", pontos: 150, status: "ativo" },
  { nome: "Ana", pontos: 80, status: "ativo" },
  { nome: "Carlos", pontos: 180, status: "inativo" },
  { nome: "Rafa", pontos: 30, status: "ativo" }
]));
// {
//   pontuacoes: { Ana: 180, Rafa: 180 },
//   destaque: "Ana"
// }


/* ========================================
   Q2 — HISTÓRICO DE ACESSOS
   Um sistema registra os horários em que
   funcionários acessaram uma plataforma.
   Você recebe um array de registros:
   [
     { funcionario: "Ana", horario: "08:00" },
     { funcionario: "Rafa", horario: "08:30" },
     { funcionario: "Ana", horario: "09:00" }
   ]
   REGRAS:
   - Conte quantos acessos cada funcionário realizou.
   - Identifique quantos funcionários diferentes acessaram.
   - Encontre o funcionário com maior número de acessos.
   - Em caso de empate, mantenha o primeiro funcionário
     que apareceu no array.
   Retorne:
   {
     acessos: { ... },
     funcionariosUnicos: quantidade,
     destaque: nome ou null
   }
*/

function resumirAcessos(registros) {
  const acessos = {};

  for (const registro of registros) {
    const funcionario = registro.funcionario;

    if (acessos[funcionario] === undefined) {
      acessos[funcionario] = 0;
    }

    acessos[funcionario]++;
  }

  const funcionariosUnicos = Object.keys(acessos).length;

  let destaque = null;
  let maiorAcessos = 0;

  for (const funcionario in acessos) {
    if (acessos[funcionario] > maiorAcessos) {
      maiorAcessos = acessos[funcionario];
      destaque = funcionario;
    }
  }

  return {
    acessos,
    funcionariosUnicos,
    destaque
  };
}

console.log(resumirAcessos([
  { funcionario: "Ana", horario: "08:00" },
  { funcionario: "Rafa", horario: "08:30" },
  { funcionario: "Ana", horario: "09:00" },
  { funcionario: "Carlos", horario: "09:15" },
  { funcionario: "Rafa", horario: "10:00" },
  { funcionario: "Ana", horario: "11:00" }
]));
// {
//   acessos: { Ana: 3, Rafa: 2, Carlos: 1 },
//   funcionariosUnicos: 3,
//   destaque: "Ana"
// }


/* ========================================
   Q3 — CONTROLE DE RESERVAS
   Um espaço de eventos recebe solicitações
   de reserva.
   Cada solicitação possui:
   {
     nome: "Ana",
     pessoas: 4,
     confirmada: true
   }
   REGRAS:
   - Considere apenas reservas confirmadas.
   - Some a quantidade total de pessoas confirmadas.
   - Conte quantas reservas foram confirmadas.
   - Identifique o nome de quem reservou para
     o maior grupo.
   - Em caso de empate, mantenha a primeira reserva.
   Se nenhuma reserva estiver confirmada,
   o nome deve ser null.
   Retorne:
   {
     pessoas: total de pessoas,
     reservas: quantidade de reservas,
     maiorGrupo: nome do responsável ou null
   }
*/

function resumirReservas(registros) {
  let pessoas = 0;
  let reservas = 0;
  let maiorGrupo = null;
  let maiorQuantidade = 0;

  for (const registro of registros) {

    if (registro.confirmada === true) {
      pessoas += registro.pessoas;
      reservas++;

      if (registro.pessoas > maiorQuantidade) {
        maiorQuantidade = registro.pessoas;
        maiorGrupo = registro.nome;
      }
    }
  }

  return {
    pessoas,
    reservas,
    maiorGrupo
  };
}

console.log(resumirReservas([
  { nome: "Ana", pessoas: 4, confirmada: true },
  { nome: "João", pessoas: 6, confirmada: true },
  { nome: "Maria", pessoas: 3, confirmada: false },
  { nome: "Carlos", pessoas: 6, confirmada: true },
  { nome: "Bia", pessoas: 2, confirmada: true }
]));
// {
//   pessoas: 18,
//   reservas: 4,
//   maiorGrupo: "João"
// }

console.log(resumirReservas([]));
// {
//   pessoas: 0,
//   reservas: 0,
//   maiorGrupo: null
// }
