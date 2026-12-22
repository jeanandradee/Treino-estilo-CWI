/* B2 — DESAFIOS CRIATIVOS
Q1 — O JOGO DOS DEDOS
Marina e Rafael estão jogando um jogo com os dedos.
Cada um mostra uma quantidade de dedos. A soma determina o resultado:
- Soma par: vence Marina.
- Soma ímpar: vence Rafael.
Retorne o nome do vencedor e a soma.*/

function jogoDosDedos(marina, rafael) {
  const soma = Number(marina) + Number(rafael);
  const vencedor = soma % 2 === 0 ? "Marina" : "Rafael";

  return {
    soma,
    vencedor
  }
}

console.log(jogoDosDedos(3, 4));            // { soma: 7, vencedor: "Rafael" }
console.log(jogoDosDedos(2, 2));            // { soma: 4, vencedor: "Marina" }
console.log(jogoDosDedos(0, 0));            // { soma: 0, vencedor: "Marina" }


/* Q2 — A CORRIDA DOS CARROS
Três carros participam de uma corrida. Cada um percorre uma distância diferente a cada volta.
Você recebe um array com as distâncias percorridas por cada carro.
REGRAS:
- Some as distâncias de cada carro.
- Vence quem percorreu a maior distância.
- Em caso de empate, retorne ""Empate"".
- Os carros são identificados pelas posições: ""Carro 1"", ""Carro 2"" e ""Carro 3"".*/ 

function vencedorCorrida(carros) {
  let vencedor = "Empate";
  let distancia = 0;
  let empatou = false;

  for (let i = 0; i < carros.length; i++) {
    let distanciaAtual = 0;

    for (let j = 0; j < carros[i].length; j++) {
      distanciaAtual += carros[i][j];
    }

    if (distanciaAtual > distancia) {
      distancia = distanciaAtual;
      vencedor = `Carro ${i + 1}`;
      empatou = false;
    } else if (distanciaAtual === distancia) {
      empatou = true;
    }
  }

  if (empatou) {
    vencedor = "Empate";
  }

  return {
    vencedor,
    distancia
  };
}

console.log(vencedorCorrida([ [10, 20, 30], [15, 15, 20], [5, 10, 15] ]));
// { vencedor: "Carro 1", distancia: 60 }
console.log(vencedorCorrida([ [10, 20], [15, 15], [5, 10] ]));
// { vencedor: "Empate", distancia: 30 }


/* Q3 — O RESTAURANTE MALUCO
Um restaurante criou uma promoção: cada pedido recebe um desconto dependendo do prato escolhido.
Preços:
- ""PIZZA"": R$ 40
- ""HAMBURGUER"": R$ 25
- ""LASANHA"": R$ 35
Promoção:
- Comprou PIZZA: desconto de R$ 5.
- Comprou HAMBURGUER: desconto de R$ 3.
- Comprou LASANHA: desconto de R$ 4.
A função deve calcular o valor total dos pedidos após os descontos.
Pedidos desconhecidos devem ser ignorados.*/

function fecharPedido(pedidos) {
  let valor = 0;

  for (let pedido of pedidos) {
    if (pedido === "PIZZA") {
      valor += 35;
    } else if (pedido === "HAMBURGUER") {
      valor += 22;
    } else if (pedido === "LASANHA") {
      valor += 31;
    }
  }

  return valor;
}

console.log(fecharPedido([ "PIZZA", "HAMBURGUER", "LASANHA" ]));        // 88
console.log(fecharPedido([ "PIZZA", "PIZZA", "OUTRO" ]));               // 70
console.log(fecharPedido([]));                                          // 0


/* Q4 — O CAMPEONATO DE VIDEOGAME
Dois jogadores estão disputando uma partida. Cada um possui uma sequência de resultados:
- ""V"": vitória, vale 3 pontos.
- ""E"": empate, vale 1 ponto.
- ""D"": derrota, vale 0 pontos.
A função deve:
- Calcular a pontuação dos dois jogadores.
- Identificar o vencedor.
- Se os dois tiverem a mesma pontuação, retornar ""Empate"".*/
function resultadoCampeonato(jogador1, jogador2) {
  let pontos1 = 0;
  let pontos2 = 0;
  let vencedor = "Empate";

  for (let resultado of jogador1) {
    if (resultado === "V") {
      pontos1 += 3;
    } else if (resultado === "E") {
      pontos1++;
    }
  }

  for (let resultado of jogador2) {
    if (resultado === "V") {
      pontos2 += 3;
    } else if (resultado === "E") {
      pontos2++;
    }
  }

  if (pontos1 > pontos2) {
    vencedor = "Jogador 1";
  } else if (pontos2 > pontos1) {
    vencedor = "Jogador 2";
  }

  return {
    pontos1,
    pontos2,
    vencedor
  };
}

console.log(resultadoCampeonato( ["V", "E", "D", "V"], ["V", "V", "D", "D"] ));
// { pontos1: 7, pontos2: 6, vencedor: "Jogador 1" }

console.log(resultadoCampeonato( ["V", "D"], ["E", "E"] ));
// { pontos1: 3, pontos2: 2, vencedor: "Jogador 1" }

console.log(resultadoCampeonato([], []));
// { pontos1: 0, pontos2: 0, vencedor: "Empate" }