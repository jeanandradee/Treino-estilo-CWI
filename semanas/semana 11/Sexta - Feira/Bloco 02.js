/* ========================================
   B2 — DESAFIOS CRIATIVOS | CWI
   ========================================
   Q1 — A LOJA DE FIGURINHAS
Cada figurinha possui:
{ numero: 10, quantidade: 3 }
Encontre o número da figurinha com maior
quantidade.
Se houver empate, mantenha a primeira.
Retorne:
{
  maisComum: número ou null,
  total: quantidade total de figurinhas
}
======================================== */

function analisarFigurinhas(figurinhas) {
  const maisComum = figurinhas.length === 0 ? null
    :  figurinhas.reduce((atual, proximo) =>
      atual.quantidade >= proximo.quantidade
        ? atual
        : proximo
    ).numero;
  
  const total = figurinhas.reduce((acc, f) => acc + f.quantidade ,0);

  return {
    maisComum,
    total
  };
}

console.log(analisarFigurinhas([ { numero: 10, quantidade: 3 },
{ numero: 25, quantidade: 5 }, { numero: 40, quantidade: 2 } ]));
// { maisComum: 25, total: 10 }

console.log(analisarFigurinhas([]));
// { maisComum: null, total: 0 }


/* Q2 — O CENTRO DE MENSAGENS
Cada mensagem possui:
{ remetente: "Ana", texto: "Olá" }
Conte quantas mensagens cada remetente enviou.
Retorne um objeto com os nomes e quantidades.
======================================== */

function contarMensagens(mensagens) {
  let contador = mensagens.reduce((acc, m) => {
    acc[m.remetente] = (acc[m.remetente] || 0 ) + 1;
    return acc;
  }, {});
  
  return contador;
}

console.log(contarMensagens([ { remetente: "Ana", texto: "Olá" }, { remetente: "Beto", texto: "Oi" },
{ remetente: "Ana", texto: "Tudo bem?" }, { remetente: "Caio", texto: "Bom dia" },{ remetente: "Beto", texto: "Até mais" } ]));
// { Ana: 2, Beto: 2, Caio: 1 }


/* Q3 — A EXPEDIÇÃO NAS MONTANHAS
Cada etapa possui:
{ local: "Serra", distancia: 12 }
Calcule a distância total e encontre a etapa
mais longa.
Em caso de empate, mantenha a primeira.
Retorne:
{
  total: número,
  maiorEtapa: local ou null
}
======================================== */

function analisarExpedicao(etapas) {
  const total = etapas.reduce((acc, e) => acc + e.distancia ,0);
  const maiorEtapa = etapas.length === 0 ? null
    : etapas.reduce((atual, proximo) =>
      atual.distancia >= proximo.distancia
        ? atual
        : proximo
    ).local;

  return {
    total,
    maiorEtapa
  }
}

console.log(analisarExpedicao([{ local: "Serra", distancia: 12 }, { local: "Vale", distancia: 20 },
 { local: "Caverna", distancia: 8 } ]));  // { total: 40, maiorEtapa: "Vale" }


/* Q4 — A FINAL DO ARCADE
Dois jogadores disputaram várias rodadas.
Cada jogador possui:
{
  nome: "Lia",
  pontos: [10, 5, 8]
}
Calcule a pontuação total dos dois jogadores.
Retorne:
{
  vencedor: nome ou "Empate",
  diferenca: número,
  placar: objeto com os totais
}
======================================== */

function resultadoArcade(jogadores) {
  let vencedor = "Empate";
  let diferenca = 0;
  let placar = {};

  for (let { nome, pontos } of jogadores) {
    const total = pontos.reduce((acc, p) => acc + p, 0);

    placar[nome] = total;
  }

  const nomes = Object.keys(placar);

  if (nomes.length === 2) {
    const jogadorA = nomes[0];
    const jogadorB = nomes[1];

    if (placar[jogadorA] > placar[jogadorB]) {
      vencedor = jogadorA;
    } else if (placar[jogadorB] > placar[jogadorA]) {
      vencedor = jogadorB;
    }

    diferenca = Math.abs(placar[jogadorA] - placar[jogadorB]);
  }

  return {
    vencedor,
    diferenca,
    placar
  };
}

console.log(resultadoArcade([ { nome: "Lia", pontos: [10, 5, 8] }, { nome: "Ravi", pontos: [8, 7, 6] } ]));
// { vencedor: "Lia", diferenca: 2, placar: { Lia: 23, Ravi: 21 } }

