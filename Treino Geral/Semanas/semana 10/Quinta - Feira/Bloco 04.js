/* ========================================
   B4 — SIMULAÇÃO PRÁTICA | CWI
   ========================================
   INSTRUÇÕES:
   - Leia atentamente todas as regras.
   - Crie as funções solicitadas.
   - Respeite os formatos de retorno.
   - Considere também os casos extremos.
   ========================================
   Q1 — DECODIFICADOR DE TRANSMISSÃO
   ========================================
Uma equipe de exploração espacial recebe mensagens
numéricas codificadas por uma estação distante.
Cada número representa uma letra conforme a tabela:
1 = A
2 = B
3 = C
...
26 = Z
REGRAS:
- Receba um array de números.
- Converta cada número na letra correspondente.
- O número 0 representa um espaço.
- Valores menores que 0 ou maiores que 26
  devem ser ignorados.
- Retorne a mensagem completa em letras maiúsculas.
*/

function decodificarMensagem(codigos){
  let mensagem = "";

  for (let codigo of codigos) {

    if (codigo < 0 || codigo > 26) {
      continue;
    }

    if (codigo === 0) {
      mensagem += " ";
    } else {
      mensagem += String.fromCharCode(codigo + 64);
    }
  }

  return mensagem;
}
console.log(decodificarMensagem([3, 1, 20, 0, 4, 15, 7])); // "CAT DOG"
console.log(decodificarMensagem([10, 1, 22, 1])); // "JAVA"
console.log(decodificarMensagem([8, 9, 0, 27, 2])); // "HI B"


/* ========================================
   Q2 — ORGANIZADOR DE TORNEIO
   ========================================
Um torneio de jogos possui várias partidas.
Cada partida é representada por um objeto:
{
  jogadorA: "Lia",
  jogadorB: "Noah",
  pontosA: 10,
  pontosB: 7
}
REGRAS:
- Cada vitória vale 3 pontos para o vencedor.
- Em caso de empate, cada jogador recebe 1 ponto.
- Cada derrota vale 0 pontos.
- Retorne um objeto contendo:
  - vencedor: nome do jogador com mais pontos;
  - pontuacao: total de pontos do vencedor;
  - empates: quantidade de partidas empatadas.
- Se houver empate na pontuação total entre jogadores,
  retorne "Torneio empatado".
- Se não houver partidas, retorne null.
*/

function analisarTorneio(partidas) {
  if (partidas.length === 0) {
    return null;
  }

  const pontuacao = {};
  let empates = 0;

  for (let partida of partidas) {

    const { jogadorA, jogadorB, pontosA, pontosB } = partida;

    if (pontuacao[jogadorA] === undefined) {
      pontuacao[jogadorA] = 0;
    }

    if (pontuacao[jogadorB] === undefined) {
      pontuacao[jogadorB] = 0;
    }

    if (pontosA > pontosB) {
      pontuacao[jogadorA] += 3;

    } else if (pontosB > pontosA) {
      pontuacao[jogadorB] += 3;

    } else {
      pontuacao[jogadorA] += 1;
      pontuacao[jogadorB] += 1;
      empates++;
    }
  }

  const jogadores = Object.keys(pontuacao);

  jogadores.sort((a, b) => pontuacao[b] - pontuacao[a]);

  if (
    jogadores.length > 1 &&
    pontuacao[jogadores[0]] === pontuacao[jogadores[1]]
  ) {
    return "Torneio empatado";
  }

  return {
    vencedor: jogadores[0],
    pontuacao: pontuacao[jogadores[0]],
    empates: empates
  };
}


const partidas = [{ jogadorA: "Lia", jogadorB: "Noah", pontosA: 10, pontosB: 7 },
 { jogadorA: "Noah", jogadorB: "Bia", pontosA: 8, pontosB: 8 },
 { jogadorA: "Lia", jogadorB: "Bia", pontosA: 5, pontosB: 3 } ];

console.log(analisarTorneio(partidas)); // { vencedor: "Lia", pontuacao: 6, empates: 1 }


/* ========================================
   Q3 — SIMULADOR DE ELEVADOR DE CARGA
   ========================================
Um elevador industrial recebe comandos de movimentação
de carga.
O array recebe comandos no formato:
[
  { acao: "entrar", peso: 120 },
  { acao: "sair", peso: 40 }
]
REGRAS:
- O elevador começa vazio.
- "entrar": adiciona o peso informado.
- "sair": remove o peso informado.
- A capacidade máxima é de 500 kg.
- Não permita que a carga ultrapasse 500 kg.
- Não permita retirar mais peso do que existe.
- Comandos inválidos ou que violem as regras
  devem ser ignorados.
- Retorne um objeto contendo:
  - cargaFinal: peso que permaneceu no elevador;
  - comandosExecutados: quantidade de comandos válidos executados;
  - maiorCarga: maior peso atingido durante a simulação.
*/

function simularElevador(comandos) {
  let cargaFinal = 0;
  let comandosExecutados = 0;
  let maiorCarga = 0;

  for (let { acao, peso } of comandos) {

    if (peso < 0) {
      continue;
    }

    if (acao === "entrar" && cargaFinal + peso <= 500) {
      cargaFinal += peso;
      comandosExecutados++;
    } else if (acao === "sair" && cargaFinal - peso >= 0) {
      cargaFinal -= peso;
      comandosExecutados++;
    } else {
      continue;
    }

    if (cargaFinal > maiorCarga) {
      maiorCarga = cargaFinal;
    }
  }

  return {
    cargaFinal,
    comandosExecutados,
    maiorCarga
  };
}

const comandos = [ { acao: "entrar", peso: 200 }, { acao: "entrar", peso: 150 },
 { acao: "sair", peso: 50 }, { acao: "entrar", peso: 300 }, { acao: "sair", peso: 400 } ];

console.log(simularElevador(comandos));  // { cargaFinal: 300, comandosExecutados: 4, maiorCarga: 350 }