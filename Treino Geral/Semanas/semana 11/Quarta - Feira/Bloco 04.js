/* ========================================
   B4 — SIMULAÇÃO CWI | PRÁTICA
   ========================================
   Q1 — A CORRIDA DOS ENTREGADORES
   Uma empresa registrou o tempo que cada
   entregador levou para concluir uma entrega.
   Cada registro possui:
   { nome: "Lucas", minutos: 35 }
   REGRAS:
   - Encontre quem realizou a entrega mais rápida.
   - Se houver empate, mantenha quem apareceu primeiro.
   - Retorne o nome e o tempo do vencedor.
   - Se a lista estiver vazia, retorne:
     { nome: "Nenhum", minutos: 0 }
======================================== */

function encontrarMaisRapido(entregas) {
  if (entregas.length === 0) {
    return { nome: "Nenhum", minutos: 0 };
  }

  let maisRapido = null;

  for (let { nome, minutos } of entregas) {
    if (maisRapido === null || minutos < maisRapido.minutos) {
      maisRapido = { nome, minutos };
    }
  }

  return maisRapido;
}

console.log(encontrarMaisRapido([ { nome: "Lucas", minutos: 35 },
 { nome: "Marina", minutos: 28 }, { nome: "Pedro", minutos: 40 } ]));
// { nome: "Marina", minutos: 28 }

console.log(encontrarMaisRapido([ { nome: "Ana", minutos: 20 },
 { nome: "Beto", minutos: 20 } ]));
// { nome: "Ana", minutos: 20 }

console.log(encontrarMaisRapido([]));
// { nome: "Nenhum", minutos: 0 }


/* ========================================
   Q2 — O COFRE DOS PIRATAS
   Um grupo de piratas encontrou uma mensagem
   contendo letras, números e símbolos.
   Crie uma função que conte:
   - Quantas letras existem na mensagem.
   - Quantos números existem.
   - Quantos outros caracteres existem.
   Retorne um objeto com:
   letras, numeros e outros.
======================================== */

function analisarMapa(mensagem) {
  let letras = 0;
  let numeros = 0;
  let outros = 0;

  for (let caractere of mensagem) {

    if (/[a-zA-Z]/.test(caractere)) {
      letras++;

    } else if (/[0-9]/.test(caractere)) {
      numeros++;

    } else {
      outros++;
    }
  }

  return {
    letras,
    numeros,
    outros
  };
}

console.log(analisarMapa("TESOURO 123!"));
// { letras: 7, numeros: 3, outros: 2 }

console.log(analisarMapa("A1 B2"));
// { letras: 2, numeros: 2, outros: 1 }

console.log(analisarMapa("!!!"));
// { letras: 0, numeros: 0, outros: 3 }


/* ========================================
   Q3 — O CAMPEONATO DE ROBÔS
   Cada robô possui um nome e uma lista de
   pontos conquistados nas rodadas.
   Exemplo:
   { nome: "Robo-X", pontos: [10, 5, 8] }
   REGRAS:
   - Calcule a pontuação total de cada robô.
   - Classifique quem tiver pelo menos 20 pontos.
   - Ordene os classificados da maior pontuação
     para a menor.
   - Em caso de empate, preserve a ordem original.
   - Retorne o nome do campeão.
   - Se ninguém se classificar, use "Sem campeão".
   FORMATO:
   {
     campeao: "Robo-X",
     classificados: [
       { nome: "Robo-X", total: 23 }
     ]
   }
======================================== */

function resultadoCampeonato (robos) {
  let campeao = "Sem campeão";
  let classificados = [];

  for (let { nome, pontos } of robos) {
    const total = pontos.reduce((acc, p) => acc + p, 0);

    if (total >= 20) {
      classificados.push({ nome, total });
    }
  }

  classificados.sort((a, b) => b.total - a.total);

  if (classificados.length > 0) {
    campeao = classificados[0].nome;
  }

  return {
    campeao,
    classificados
  };
}

console.log(resultadoCampeonato([
  { nome: "Robo-X", pontos: [10, 5, 8] },
  { nome: "Robo-Y", pontos: [5, 4, 3] },
  { nome: "Robo-Z", pontos: [10, 6, 5] }
]));
// {
//   campeao: "Robo-X",
//   classificados: [
//     { nome: "Robo-X", total: 23 },
//     { nome: "Robo-Z", total: 21 }
//   ]
// }

console.log(resultadoCampeonato([
  { nome: "Robo-A", pontos: [5, 5] },
  { nome: "Robo-B", pontos: [8, 4] }
]));
// { campeao: "Sem campeão", classificados: [] }

console.log(resultadoCampeonato([
  { nome: "Robo-A", pontos: [10, 10] },
  { nome: "Robo-B", pontos: [15, 5] },
  { nome: "Robo-C", pontos: [8, 8] }
]));
// {
//   campeao: "Robo-A",
//   classificados: [
//     { nome: "Robo-A", total: 20 },
//     { nome: "Robo-B", total: 20 }
//   ]
// }