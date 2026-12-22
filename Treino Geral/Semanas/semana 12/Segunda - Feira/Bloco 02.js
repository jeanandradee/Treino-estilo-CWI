/* ========================================
   B2 — DESAFIOS CRIATIVOS | CWI
   ========================================
   Q1 — O CAMPEONATO DE ARCADES
   Três jogadores participaram de um campeonato.
   Cada jogador possui:
   {
     nome: "Lia",
     partidas: [
       { pontos: 120, venceu: true },
       { pontos: 90, venceu: false },
       { pontos: 150, venceu: true }
     ]
   }
   REGRAS:
   - Calcule os pontos totais de cada jogador.
   - Conte quantas partidas cada um venceu.
   - O campeão será quem tiver mais vitórias.
   - Em caso de empate em vitórias, vence quem tiver
     mais pontos totais.
   - Se ainda houver empate, mantenha o primeiro.
   Retorne:
   {
     campeao: nome ou null,
     vitorias: número,
     pontos: número
   }
   Se não houver jogadores, retorne:
   { campeao: null, vitorias: 0, pontos: 0 }
*/

function campeonatoArcades(jogadores) {
  if (jogadores.length === 0) {
    return { campeao: null, vitorias: 0, pontos: 0 };
  }

  let melhor = {
    campeao: null,
    vitorias: -1,
    pontos: -1
  };

  for (let { nome, partidas } of jogadores) {
    let quantidadeVitorias = 0;
    let pontosAtual = 0;

    for (let { pontos: pnt, venceu } of partidas) {
      pontosAtual += pnt;

      if (venceu) {
        quantidadeVitorias++;
      }
    }

    if (
      quantidadeVitorias > melhor.vitorias ||
      (quantidadeVitorias === melhor.vitorias &&
       pontosAtual > melhor.pontos)
    ) {
      melhor.campeao = nome;
      melhor.vitorias = quantidadeVitorias;
      melhor.pontos = pontosAtual;
    }
  }

  return {
    campeao: melhor.campeao,
    vitorias: melhor.vitorias,
    pontos: melhor.pontos
  };
}

console.log(campeonatoArcades([
  { nome: "Lia", partidas: [
    { pontos: 120, venceu: true },
    { pontos: 90, venceu: false },
    { pontos: 150, venceu: true }
  ]},
  { nome: "Ravi", partidas: [
    { pontos: 200, venceu: true },
    { pontos: 180, venceu: true },
    { pontos: 100, venceu: true }
  ]},
  { nome: "Noah", partidas: [
    { pontos: 300, venceu: false },
    { pontos: 250, venceu: true }
  ]}
]));
// { campeao: "Ravi", vitorias: 3, pontos: 480 }


/* ========================================
   Q2 — A MENSAGEM INTERCEPTADA
   Uma central recebeu uma mensagem formada por palavras.
   Você recebe uma string contendo palavras separadas
   por espaços.
   A função deve:
   - Contar quantas palavras possuem pelo menos 5 letras.
   - Encontrar a palavra mais longa.
   - Ignorar diferenças entre maiúsculas e minúsculas
     na comparação.
   - Em caso de empate no tamanho, manter a primeira.
   - Ignorar espaços extras no início, no final e entre
     as palavras.
   Retorne:
   {
     quantidade: número,
     maiorPalavra: palavra original ou null
   }
   Se a mensagem estiver vazia ou só tiver espaços:
   { quantidade: 0, maiorPalavra: null }
*/

function analisarMensagem(mensagem) {
  mensagem = mensagem.trim().split(/\s+/);

  if (mensagem[0] === "") {
    return {
      quantidade: 0,
      maiorPalavra: null
    };
  }

  const quantidade = mensagem.filter(p => p.length >= 5).length;

  const maiorPalavra = mensagem.reduce((atual, proximo) => {
    return atual.length >= proximo.length
      ? atual
      : proximo;
  });

  return {
    quantidade,
    maiorPalavra
  };
}

console.log(analisarMensagem("  ALERTA nave chegando ao planeta  "));
// { quantidade: 3, maiorPalavra: "chegando" }

console.log(analisarMensagem("sol lua mar"));
// { quantidade: 0, maiorPalavra: "sol" }


/* ========================================
   Q3 — A EXPEDIÇÃO PERDIDA
   Uma equipe explorou várias regiões.
   Cada região possui:
   {
     nome: "Floresta",
     recursos: ["água", "madeira", "ouro"]
   }
   A função deve:
   - Contar quantos recursos diferentes foram encontrados
     no total (sem repetir recursos).
   - Identificar a região que encontrou mais recursos.
   - Em caso de empate, manter a primeira região.
   - A comparação dos recursos deve ignorar maiúsculas
     e minúsculas.
   - Preserve a escrita original do primeiro recurso
     encontrado no resultado.
   Retorne:
   {
     recursosUnicos: array,
     regiaoDestaque: nome ou null
   }
   Se não houver regiões:
   { recursosUnicos: [], regiaoDestaque: null }
*/

function analisarExpedicao(regioes) {
  if (regioes.length === 0) {
    return {
      recursosUnicos: [],
      regiaoDestaque: null
    };
  }

  let recursosUnicos = [];
  let recursosComparacao = [];
  let regiaoDestaque = null;
  let maiorQuantidade = -1;

  for (let { nome, recursos } of regioes) {
    if (recursos.length > maiorQuantidade) {
      maiorQuantidade = recursos.length;
      regiaoDestaque = nome;
    }

    for (let recurso of recursos) {
      let recursoMinusculo = recurso.toLowerCase();

      if (!recursosComparacao.includes(recursoMinusculo)) {
        recursosUnicos.push(recurso);
        recursosComparacao.push(recursoMinusculo);
      }
    }
  }

  return {
    recursosUnicos,
    regiaoDestaque
  };
}

console.log(analisarExpedicao([
  { nome: "Floresta", recursos: ["água", "madeira", "ouro"] },
  { nome: "Montanha", recursos: ["Ouro", "pedra"] },
  { nome: "Praia", recursos: ["água", "areia", "concha", "sal"] }
]));
// {
//   recursosUnicos: ["água", "madeira", "ouro", "pedra", "areia", "concha", "sal"],
//   regiaoDestaque: "Praia"
// }

console.log(analisarExpedicao([]));
// { recursosUnicos: [], regiaoDestaque: null }