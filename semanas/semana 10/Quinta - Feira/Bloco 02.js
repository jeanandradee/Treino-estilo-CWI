/* ========================================
   B2 — DESAFIOS PRÁTICOS | CWI
   ========================================
   Q1 — O JOGO DOS DEDOS
   ========================================
Em uma brincadeira, dois jogadores mostram
uma quantidade de dedos ao mesmo tempo.
Crie a função resultadoRodada(dedosA, dedosB).
REGRAS:
- Some os dedos apresentados pelos jogadores.
- Se a soma for par, o jogador A vence.
- Se a soma for ímpar, o jogador B vence.
- Cada jogador pode mostrar de 0 a 5 dedos.
- Se algum valor estiver fora desse intervalo,
  retorne "Jogada invalida".
RETORNOS:
- "Jogador A venceu"
- "Jogador B venceu"
- "Jogada invalida"
*/

function resultadoRodada(dedosA, dedosB) {
  dedosA = Number(dedosA)
  dedosB = Number(dedosB)
  let somaDedos = dedosA + dedosB;

  return dedosA < 0 || dedosA > 5 || dedosB < 0 || dedosB > 5 ? "Jogada invalida"
    : somaDedos % 2 === 0 ? "Jogador A venceu" : "Jogador B venceu"; 
}

console.log(resultadoRodada(2, 4));         // "Jogador A venceu"
console.log(resultadoRodada(3, 2));         // "Jogador B venceu"
console.log(resultadoRodada(0, 0));         // "Jogador A venceu"
console.log(resultadoRodada(6, 2));         // "Jogada invalida"


/* ========================================
   Q2 — O DESAFIO DO ELEVADOR DE CARGA
   ========================================
Um depósito utiliza um elevador para transportar
caixas entre os andares.
Cada caixa possui um peso, e o elevador precisa
transportar todas as caixas de uma única vez.
Crie a função calcularCarga(pesoCaixa, quantidade).
REGRAS:
- Calcule o peso total das caixas.
- O elevador suporta até 500 kg.
- Se o peso total ultrapassar 500 kg,
  retorne "Carga excedida".
- Se o peso total for exatamente 500 kg,
  retorne "Carga maxima".
- Caso contrário, retorne quantos quilos
  ainda podem ser transportados.
- Peso e quantidade devem ser maiores que zero.
- Se algum deles for inválido, retorne null.
*/

function calcularCarga(pesoCaixa, quantidade) {
  const cargaMaxima = 500;

  if (pesoCaixa <= 0 || quantidade <= 0) {
    return null;
  }

  const pesoTotal = pesoCaixa * quantidade;

  return pesoTotal > cargaMaxima ? "Carga excedida"
    : pesoTotal === cargaMaxima ? "Carga maxima"
    : cargaMaxima - pesoTotal;
}

console.log(calcularCarga(50, 4));          // 200
console.log(calcularCarga(100, 5));         // "Carga maxima"
console.log(calcularCarga(120, 5));         // "Carga excedida"
console.log(calcularCarga(30, 2));          // 60
console.log(calcularCarga(0, 4));           // null


/* ========================================
   Q3 — A SENHA DO LABORATÓRIO
   ========================================
Um laboratório possui um sistema de segurança
que utiliza uma senha numérica de quatro dígitos.
Para liberar o acesso, o sistema verifica
três condições:
1. A senha precisa ser igual a 2468.
2. O usuário precisa ter um cartão autorizado.
3. O laboratório não pode estar em modo de segurança.
Crie a função liberarLaboratorio(senha, cartao, modoSeguranca).
REGRAS:
- senha: código informado pelo usuário.
- cartao: boolean indicando se o cartão está autorizado.
- modoSeguranca: boolean indicando se o modo
  de segurança está ativado.
- Se a senha estiver incorreta, retorne "Senha incorreta".
- Se o cartão não estiver autorizado,
  retorne "Cartao nao autorizado".
- Se o modo de segurança estiver ativado,
  retorne "Acesso bloqueado".
- Se todas as condições forem atendidas,
  retorne "Laboratorio liberado".
ATENÇÃO:
As verificações devem seguir a ordem apresentada.
*/

function liberarLaboratorio(senha, cartao, modoSeguranca) {
  if (senha !== 2468) {
    return "Senha incorreta";
  }

  if (cartao !== true) {
    return "Cartao nao autorizado";
  }

  if (modoSeguranca === true) {
    return "Acesso bloqueado";
  }

  return "Laboratorio liberado";
}

console.log(liberarLaboratorio(2468, true, false));         // "Laboratorio liberado"
console.log(liberarLaboratorio(1234, true, false));         // "Senha incorreta"
console.log(liberarLaboratorio(2468, false, false));        // "Cartao nao autorizado"
console.log(liberarLaboratorio(2468, true, true));          // "Acesso bloqueado"
console.log(liberarLaboratorio(1234, false, true));         // "Senha incorreta"


/* ========================================
   Q4 — ORGANIZADOR DE VIAGEM
   ========================================
Uma pessoa está organizando uma viagem e possui
um orçamento limitado.
Crie a função calcularViagem(orcamento, passagem, hospedagem).
A função recebe:
- orcamento: dinheiro disponível.
- passagem: custo da passagem.
- hospedagem: custo da hospedagem.
REGRAS:
- Some os custos da passagem e hospedagem.
- Se o custo total ultrapassar o orçamento,
  retorne "Orcamento insuficiente".
- Caso contrário, retorne um objeto contendo:
  - gasto: valor total utilizado.
  - restante: dinheiro que sobrou.
  - podeViajar: true.
- Se algum dos três valores for negativo,
  retorne null.
*/

function calcularViagem(orcamento, passagem, hospedagem) {

  if (orcamento < 0 || passagem < 0 || hospedagem < 0) {
    return null;
  }

  const gasto = passagem + hospedagem;

  if (gasto > orcamento) {
    return "Orcamento insuficiente";
  }

  const restante = orcamento - gasto;

  return {
    gasto: gasto,
    restante: restante,
    podeViajar: true
  };
}

console.log(calcularViagem(1000, 300, 400));            // { gasto: 700, restante: 300, podeViajar: true }
console.log(calcularViagem(500, 300, 250));             // "Orcamento insuficiente"
console.log(calcularViagem(800, 400, 400));             // { gasto: 800, restante: 0, podeViajar: true }
console.log(calcularViagem(500, -100, 200));            // null