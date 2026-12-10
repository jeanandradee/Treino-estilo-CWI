/* ========================================
   B2 — DESAFIOS CRIATIVOS | CWI
   ========================================
   Q1 — A LOJA DE FIGURINHAS
   Uma loja recebeu uma coleção de figurinhas.
   Cada figurinha possui:
   { numero: 10, quantidade: 3 }
   REGRAS:
   - Encontre o número da figurinha com maior quantidade.
   - Se houver empate, mantenha a primeira.
   - Retorne também a quantidade total de figurinhas.
   - Se a lista estiver vazia, retorne:
     { maisComum: null, total: 0 }
======================================== */

function analisarFigurinhas(figurinhas) {
  let maisComum = null;
  let quantidadeMaisComum = 0;
  let total = 0;
 
  for (let { numero, quantidade } of figurinhas) {
    if (maisComum === null || quantidade > quantidadeMaisComum) {
      quantidadeMaisComum = quantidade,
      maisComum = numero;
    }
    total += quantidade;
  }

  return {
    maisComum,
    total
  };
}

console.log(analisarFigurinhas([ { numero: 10, quantidade: 3 },
 { numero: 15, quantidade: 5 }, { numero: 20, quantidade: 2 } ]));
// { maisComum: 15, total: 10 }

console.log(analisarFigurinhas([ { numero: 7, quantidade: 4 }, { numero: 9, quantidade: 4 } ]));
// { maisComum: 7, total: 8 }

console.log(analisarFigurinhas([]));
// { maisComum: null, total: 0 }


/* ========================================
   Q2 — A CENTRAL DE MENSAGENS
   Uma central recebeu várias mensagens.
   Cada mensagem possui:
   { remetente: "Ana", texto: "Olá" }
   REGRAS:
   - Conte quantas mensagens cada remetente enviou.
   - Retorne um objeto com o nome do remetente
     e a quantidade de mensagens.
   - Preserve todos os remetentes encontrados.
======================================== */

function resumirMensagens(mensagens) {
  const resultado = mensagens.reduce((acc, m) => {
    acc[m.remetente] = (acc[m.remetente] || 0) +1
    return acc;
  }, {});

  return resultado;
}

console.log(resumirMensagens([ { remetente: "Ana", texto: "Olá" }, { remetente: "Beto", texto: "Oi" },
 { remetente: "Ana", texto: "Tudo bem?" }, { remetente: "Caio", texto: "Bom dia" },
 { remetente: "Beto", texto: "Até logo" } ]));
// { Ana: 2, Beto: 2, Caio: 1 }

console.log(resumirMensagens([]));
// {}


/* ========================================
   Q3 — A EXPEDIÇÃO NA MONTANHA
   Uma equipe percorreu várias etapas.
   Cada etapa possui:
   { nome: "Trilha Norte", distancia: 8 }
   REGRAS:
   - Some a distância de todas as etapas.
   - Encontre a etapa de maior distância.
   - Se houver empate, mantenha a primeira.
   - Retorne a distância total e o nome da
     etapa mais longa.
   - Se não houver etapas, retorne:
     { total: 0, maiorEtapa: null }
======================================== */

function analisarExpedicao(etapas) {
  const total = etapas.reduce((acc, e) => acc + e.distancia ,0);
  const maiorEtapa = etapas.length === 0
    ? null
    : etapas.reduce((atual, proxima) => {
        return proxima.distancia > atual.distancia
          ? proxima
          : atual;
      }).nome;

  return {
    total,
    maiorEtapa
  }
}

console.log(analisarExpedicao([ { nome: "Trilha Norte", distancia: 8 },{ nome: "Vale Azul", distancia: 12 },
 { nome: "Pico Alto", distancia: 5 }])); 
// { total: 25, maiorEtapa: "Vale Azul" }

console.log(analisarExpedicao([{ nome: "Rota A", distancia: 10 }, { nome: "Rota B", distancia: 10 }]));
// { total: 20, maiorEtapa: "Rota A" }

console.log(analisarExpedicao([]));
// { total: 0, maiorEtapa: null }


/* ========================================
   Q4 — A FINAL DO ARCADE
   Dois jogadores disputaram várias rodadas.
   Cada jogador possui:
   {
     nome: "Lia",
     pontos: [10, 5, 8]
   }
   REGRAS:
   - Calcule o total de pontos de cada jogador.
   - Identifique o vencedor.
   - Em caso de empate, retorne "Empate".
   - Retorne também a diferença de pontos.
   - Retorne os totais dos dois jogadores.
   - Considere que sempre serão recebidos
     exatamente dois jogadores.
======================================== */

function finalizarPartida(jogadores) {
  const [jogadorA, jogadorB] = jogadores;

  const totalA = jogadorA.pontos.reduce((acc, p) => acc + p, 0);
  const totalB = jogadorB.pontos.reduce((acc, p) => acc + p, 0);

  const vencedor = totalA > totalB
    ? jogadorA.nome
    : totalB > totalA
      ? jogadorB.nome
      : "Empate";

  const diferenca = Math.abs(totalA - totalB);

  return {
    vencedor,
    diferenca,
    pontuacoes: {
      [jogadorA.nome]: totalA,
      [jogadorB.nome]: totalB
    }
  };
}

console.log(finalizarPartida([ { nome: "Lia", pontos: [10, 5, 8] }, { nome: "Ravi", pontos: [8, 6, 5] } ]));
// { vencedor: "Lia", diferenca: 4, pontuacoes: { Lia: 23, Ravi: 19 } }

console.log(finalizarPartida([ { nome: "Ana", pontos: [10, 10] }, { nome: "Beto", pontos: [15, 5] } ]));
// { vencedor: "Empate", diferenca: 0, pontuacoes: { Ana: 20, Beto: 20 } }