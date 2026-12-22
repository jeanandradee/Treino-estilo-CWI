/* ========================================
   B4 — SIMULAÇÃO PRÁTICA CWI
   ========================================
   Q1 — ORGANIZAÇÃO DE RESULTADOS
   Uma competição registra o desempenho dos
   participantes em diferentes etapas.
   Cada registro contém:
   - participante
   - etapa
   - pontos
   Crie uma solução que receba os registros e
   produza a classificação dos participantes.
   A classificação deve considerar:
   1. Maior pontuação total.
   2. Em caso de empate, maior quantidade de etapas
      com pontuação superior a zero.
   3. Persistindo o empate, ordem alfabética
      do nome do participante.
   Retorne uma lista de objetos contendo:
   - participante
   - pontuacaoTotal
   - etapasConcluidas
   Não modifique os registros originais.
   ======================================== */

function classificarParticipantes(registros) {
  let resultado = [];

  for (let i = 0; i < registros.length; i++) {
    let registro = registros[i];

    let participanteEncontrado = resultado.find(
      item => item.participante === registro.participante
    );

    if (participanteEncontrado) {
      participanteEncontrado.pontuacaoTotal += registro.pontos;

      if (registro.pontos > 0) {
        participanteEncontrado.etapasConcluidas++;
      }

    } else {

      resultado.push({
        participante: registro.participante,
        pontuacaoTotal: registro.pontos,

        etapasConcluidas: registro.pontos > 0 ? 1 : 0
      });
    }
  }

  resultado.sort((a, b) => {
    if (b.pontuacaoTotal !== a.pontuacaoTotal) {
      return b.pontuacaoTotal - a.pontuacaoTotal;
    }

    if (b.etapasConcluidas !== a.etapasConcluidas) {
      return b.etapasConcluidas - a.etapasConcluidas;
    }

    return a.participante.localeCompare(b.participante);
  });

  return resultado;
}

console.log(classificarParticipantes([
  { participante: "Bruno", etapa: 1, pontos: 20 },
  { participante: "Ana", etapa: 1, pontos: 15 },
  { participante: "Carlos", etapa: 1, pontos: 20 },
  { participante: "Bruno", etapa: 2, pontos: 10 },
  { participante: "Ana", etapa: 2, pontos: 15 },
  { participante: "Carlos", etapa: 2, pontos: 0 }
]));

// Esperado:
// [
//   { participante: "Ana", pontuacaoTotal: 30, etapasConcluidas: 2 },
//   { participante: "Bruno", pontuacaoTotal: 30, etapasConcluidas: 2 },
//   { participante: "Carlos", pontuacaoTotal: 20, etapasConcluidas: 1 }
// ]


/* ========================================
   Q2 — INTERPRETAÇÃO DE SEQUÊNCIA
   Um dispositivo recebe uma sequência de comandos
   representados por caracteres:
   U = subir
   B = descer
   E = esquerda
   R = direita
   O dispositivo começa na posição (0, 0).
   Implemente uma função calcularPosicao(comandos).
   Retorne um objeto com:
   - x: posição horizontal final.
   - y: posição vertical final.
   - movimentos: quantidade de comandos válidos.
   REGRAS:
   - U aumenta y em 1.
   - B diminui y em 1.
   - R aumenta x em 1.
   - E diminui x em 1.
   - Caracteres desconhecidos devem ser ignorados.
   - A posição pode ser negativa.
   ======================================== */

function calcularPosicao(comandos) {
  let x = 0;
  let y = 0;
  let movimentos = 0;

  let comandosSeparados = comandos.split("");

  for (let i = 0; i < comandosSeparados.length; i++) {
    if (comandosSeparados[i] === "U") {
      y++;
      movimentos++;
    } else if (comandosSeparados[i] === "B") {
      y--;
      movimentos++;
    } else if (comandosSeparados[i] === "R") {
      x++;
      movimentos++;
    } else if (comandosSeparados[i] === "E") {
      x--;
      movimentos++;
    }
  }

  return {
    x,
    y,
    movimentos
  };
}

console.log(calcularPosicao("UURRBE"));     // Esperado: { x: 1, y: 1, movimentos: 6 }
console.log(calcularPosicao("BBBBEEX"));    // Esperado: { x: -2, y: -4, movimentos: 6 }
console.log(calcularPosicao("XYZ"));        // Esperado: { x: 0, y: 0, movimentos: 0 }


/* ========================================
   Q3 — DETECÇÃO DE CONFLITOS
   Um sistema recebe intervalos de utilização
   de equipamentos.
   Cada agendamento possui:
   - equipamento
   - inicio
   - fim
   Dois agendamentos entram em conflito quando:
   - pertencem ao mesmo equipamento;
   - seus intervalos possuem sobreposição.
   Considere que um agendamento termina exatamente
   quando outro começa: nesse caso, NÃO existe conflito.
   Implemente uma função detectarConflitos(agenda).
   Retorne a quantidade total de pares de
   agendamentos que apresentam conflito.
   REGRAS:
   - Um agendamento não pode entrar em conflito
     consigo mesmo.
   - Cada par deve ser contado apenas uma vez.
   - Agendamentos de equipamentos diferentes
     não entram em conflito.
   - Não modifique a agenda original.
   ======================================== */

function detectarConflitos(agenda) {
  let conflitos = 0;

  for (let i = 0; i < agenda.length; i++) {
    for (let j = i + 1; j < agenda.length; j++) {

      let primeiro = agenda[i];
      let segundo = agenda[j];

      if (primeiro.equipamento === segundo.equipamento) {

        if (
          primeiro.fim <= segundo.inicio ||
          segundo.fim <= primeiro.inicio
        ) {
          continue;
        }

        conflitos++;
      }
    }
  }

  return conflitos;
}

console.log(detectarConflitos([
  { equipamento: "A", inicio: 8, fim: 12 },
  { equipamento: "A", inicio: 10, fim: 14 },
  { equipamento: "A", inicio: 14, fim: 16 },
  { equipamento: "B", inicio: 9, fim: 13 },
  { equipamento: "B", inicio: 11, fim: 15 }
])); // Esperado: 2

console.log(detectarConflitos([
  { equipamento: "A", inicio: 8, fim: 10 },
  { equipamento: "A", inicio: 10, fim: 12 },
  { equipamento: "B", inicio: 8, fim: 12 }
])); // Esperado: 0

console.log(detectarConflitos([]));
// Esperado: 0