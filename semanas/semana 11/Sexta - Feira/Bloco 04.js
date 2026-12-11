/* ========================================
   B4 — SIMULAÇÃO CWI
   ======================================== 
   Q1 — O FESTIVAL DE MÚSICA
Cada artista possui:
{
  nome: "Lia",
  shows: [
    { publico: 100 },
    { publico: 150 }
  ]
}
Calcule o público total de cada artista.
Identifique o artista com maior público total.
Em caso de empate, mantenha o primeiro.
Retorne:
{
  publicoTotal: número,
  destaque: nome ou null,
  artistas: [
    { nome: "Lia", total: 250 }
  ]
}
Os artistas devem aparecer do maior público
para o menor, preservando empates.
======================================== */

function analisarFestival(lista) {
  let publicoTotal = 0;
  let destaque = null;
  let artistas = [];

  for (let { nome, shows } of lista) {

    const total = shows.reduce((acc, s) => acc + s.publico, 0);

    if (destaque === null || total > destaque.total) {
      destaque = { nome, total };
    }

    publicoTotal += total;
    artistas.push({ nome, total });
  }

  artistas.sort((a, b) => b.total - a.total);

  return {
    publicoTotal,
    destaque: destaque === null ? null : destaque.nome,
    artistas
  };
}

console.log(analisarFestival([
{ nome: "Lia", shows: [{ publico: 100 }, { publico: 150 }] },
{ nome: "Ravi", shows: [{ publico: 200 }, { publico: 100 }] },
{ nome: "Noah", shows: [{ publico: 80 }, { publico: 70 }] } ]));
// { publicoTotal: 700, destaque: "Ravi",
// artistas: [ { nome: "Ravi", total: 300 }, { nome: "Lia", total: 250 }, { nome: "Noah", total: 150 } ] }


/* Q2 — A CENTRAL DE RECICLAGEM
Cada coleta possui:
{
  bairro: "Centro",
  material: "Papel",
  peso: 10}

A função deve:
- Somar o peso de todos os materiais.
- Agrupar o peso por material.
- Identificar o material mais coletado.
- Em caso de empate, manter o primeiro material.
- Retornar:
  {
    pesoTotal: número,
    porMaterial: objeto,
    destaque: material ou null
  }
======================================== */

function analisarReciclagem(coletas) {
  const pesoTotal = coletas.reduce((acc, c) => acc + c.peso ,0);
  const porMaterial = coletas.reduce((acc, c) => {
    acc[c.material] = (acc[c.material] || 0) + c.peso
    return acc;
  }, {});

  let destaque = null;
  let valorDestaque = 0;

  for (let key in porMaterial) {
    if (destaque === null || porMaterial[key] > valorDestaque) {
      destaque = key;
      valorDestaque = porMaterial[key];
    }
  }

  return {
    pesoTotal,
    porMaterial,
    destaque
  }
}

console.log(analisarReciclagem([{ bairro: "Centro", material: "Papel", peso: 10 },
{ bairro: "Norte", material: "Vidro", peso: 8 }, { bairro: "Sul", material: "Papel", peso: 5 },
{ bairro: "Centro", material: "Plástico", peso: 12 }, { bairro: "Norte", material: "Vidro", peso: 4 }]));
// { pesoTotal: 39, porMaterial: { Papel: 15, Vidro: 12, Plástico: 12 }, destaque: "Papel" }


/* Q3 — O CAMPEONATO DE ROBÔS
Cada robô possui:
{
  nome: "Atlas",
  provas: [
    { nome: "Velocidade", pontos: 10 },
    { nome: "Precisão", pontos: 8 },
    { nome: "Resistência", pontos: 9 }
  ]
}
Calcule o total de cada robô.
Classifique quem atingir pelo menos 25 pontos.
Ordene os classificados da maior para a menor.
Preserve a ordem original em caso de empate.
Retorne:
{
  campeao: nome ou "Sem campeão",
  classificados: [
    { nome: "Atlas", total: 27 }
  ],
  totalRobos: número
}

======================================== */

function resultadoRobos(robos) {
  let campeao = "Sem campeão";
  let pontuacaoCamepao = 0;
  let classificados = [];
  let totalRobos = 0;

  for (let { nome, provas } of robos) {
    let total = 0;
    totalRobos++;

    for (let { pontos } of provas) {
      total += pontos;
    }

    if (total >= 25) {
      classificados.push({ nome, total });

      if (campeao === "Sem campeão" || total > pontuacaoCamepao) {
        pontuacaoCamepao = total;
        campeao = nome;
      }
    }
  }

  classificados.sort((a, b) => b.total - a.total);

  return {
    campeao,
    classificados,
    totalRobos
  };
}

console.log(resultadoRobos([
  {
    nome: "Atlas",
    provas: [
      { nome: "Velocidade", pontos: 10 },
      { nome: "Precisão", pontos: 8 },
      { nome: "Resistência", pontos: 9 }
    ]
  },
  {
    nome: "Bolt",
    provas: [
      { nome: "Velocidade", pontos: 10 },
      { nome: "Precisão", pontos: 10 },
      { nome: "Resistência", pontos: 10 }
    ]
  },
  {
    nome: "Neo",
    provas: [
      { nome: "Velocidade", pontos: 5 },
      { nome: "Precisão", pontos: 8 },
      { nome: "Resistência", pontos: 6 }
    ]
  }
]));
// {
//   campeao: "Bolt",
//   classificados: [
//     { nome: "Bolt", total: 30 },
//     { nome: "Atlas", total: 27 }
//   ],
//   totalRobos: 3
// }