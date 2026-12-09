/* ========================================
B3 — CAÇA-BUG | CWI
INSTRUÇÕES:
- Todos os códigos possuem erros.
- Identifique e corrija os problemas.
- Preserve a finalidade original.
- Evite reescrever tudo desnecessariamente.
- Explique o motivo das correções.
======================================== 
Q1 — O INVENTÁRIO DA LOJA
Uma loja registra seus produtos neste formato:
{ nome: "Teclado", quantidade: 5 }
A função deve receber uma lista de produtos
e retornar apenas aqueles que possuem estoque
maior que zero.
O resultado deve conter os nomes dos produtos.
======================================== */

function produtosDisponiveis(produtos) {
  let disponiveis = [];

  for (let produto of produtos) {

    // CORREÇÃO:
    // Antes estava:
    // if (produto.quantidade >= 0)
    //
    // O problema é que >= 0 também aceita produtos
    // com estoque igual a zero.
    //
    // O enunciado exige estoque MAIOR que zero.
    if (produto.quantidade > 0) {

      // Adiciona o nome do produto disponível.
      disponiveis.push(produto.nome);
    }
  }

  // Retorna diretamente o array de nomes.
  // Antes era necessário utilizar map() porque
  // você estava adicionando os objetos completos.
  return disponiveis;
}

console.log(produtosDisponiveis([
  { nome: "Teclado", quantidade: 5 },
  { nome: "Mouse", quantidade: 0 },
  { nome: "Monitor", quantidade: 3 }
]));
// ["Teclado", "Monitor"]

console.log(produtosDisponiveis([
  { nome: "Mouse", quantidade: 0 },
  { nome: "Teclado", quantidade: 0 }
]));
// []


/* ========================================
Q2 — O PLACAR DO TORNEIO
Cada partida possui:
{ jogador: "Ana", pontos: 10 }
A função deve agrupar os pontos de cada jogador.
Se um jogador aparecer em várias partidas,
seus pontos devem ser acumulados.
Retorne um objeto com o nome de cada jogador
e sua pontuação total.
======================================== */

function somarPontos(partidas) {
  let placar = {};

  for (let partida of partidas) {

    // Verifica se o jogador ainda não existe no placar.
    if (!placar[partida.jogador]) {

      // Se não existir, inicializa com os pontos da partida.
      placar[partida.jogador] = partida.pontos;

    } else {

      // CORREÇÃO:
      // Antes estava:
      // placar[partida.jogador] = partida.pontos;
      //
      // Isso substituía a pontuação anterior.
      //
      // O correto é utilizar += para acumular
      // os pontos das partidas anteriores.
      placar[partida.jogador] += partida.pontos;
    }
  }

  return placar;
}

console.log(somarPontos([
  { jogador: "Ana", pontos: 10 },
  { jogador: "Beto", pontos: 8 },
  { jogador: "Ana", pontos: 5 },
  { jogador: "Beto", pontos: 7 }
]));
// { Ana: 15, Beto: 15 }

console.log(somarPontos([
  { jogador: "Carlos", pontos: 20 },
  { jogador: "Duda", pontos: 10 }
]));
// { Carlos: 20, Duda: 10 }


/* ========================================
Q3 — O DECODIFICADOR
Uma mensagem utiliza os seguintes códigos:
"A" representa "1"
"B" representa "2"
"C" representa "3"
A função deve substituir cada letra pelo
número correspondente, preservando os demais
caracteres da mensagem.
======================================== */

function decodificar(mensagem) {
  let resultado = "";

  for (let caractere of mensagem) {

    if (caractere === "A") {
      resultado += "1";

    } else if (caractere === "B") {
      resultado += "2";

    } else if (caractere === "C") {
      resultado += "3";

    } else {

      // CORREÇÃO:
      // Antes não existia um else final.
      //
      // Isso fazia com que caracteres diferentes
      // de A, B e C fossem simplesmente ignorados.
      //
      // Agora preservamos os demais caracteres
      // adicionando o próprio caractere ao resultado.
      resultado += caractere;
    }
  }

  return resultado;
}

console.log(decodificar("ABC-CA"));
// "123-31"

console.log(decodificar("CAB"));
// "312"

console.log(decodificar("A-B.C!"));
// "1-2.3!"

console.log(decodificar("XYZ"));
// "XYZ"


/* ========================================
Q4 — A CARTEIRA DIGITAL
Uma carteira registra operações:
{ tipo: "CREDITO", valor: 100 }
{ tipo: "DEBITO", valor: 30 }
A função deve:
- Somar os créditos.
- Subtrair os débitos.
- Ignorar operações desconhecidas.
- Impedir que o saldo fique negativo.
Retorne um objeto com:
saldo e debitosRecusados.
A propriedade debitosRecusados deve contar
quantos débitos foram ignorados por falta
de saldo suficiente.
======================================== */

function processarCarteira(operacoes) {
  let saldo = 0;
  let debitosRecusados = 0;

  for (let operacao of operacoes) {

    if (operacao.tipo === "CREDITO") {
      saldo += operacao.valor;

    } else if (operacao.tipo === "DEBITO") {

      // CORREÇÃO:
      // Antes estava:
      // if (saldo > operacao.valor)
      //
      // O problema é que o sinal > não permite
      // realizar um débito que deixe o saldo em zero.
      //
      // Exemplo:
      // saldo = 70 e débito = 70.
      //
      // Como 70 não é maior que 70, o débito
      // seria recusado incorretamente.
      //
      // O correto é utilizar >= porque o enunciado
      // permite que o saldo termine exatamente em zero.
      if (saldo >= operacao.valor) {
        saldo -= operacao.valor;

      } else {

        // Se não houver saldo suficiente,
        // contabiliza o débito como recusado.
        debitosRecusados++;
      }
    }

    // Operações desconhecidas são ignoradas,
    // pois não entram em nenhuma das condições.
  }

  return {
    saldo,
    debitosRecusados
  };
}

console.log(processarCarteira([
  { tipo: "CREDITO", valor: 100 },
  { tipo: "DEBITO", valor: 30 },
  { tipo: "DEBITO", valor: 70 },
  { tipo: "DEBITO", valor: 10 },
  { tipo: "CREDITO", valor: 50 }
]));
// { saldo: 50, debitosRecusados: 1 }


// Teste adicional: saldo terminando exatamente em zero.
console.log(processarCarteira([
  { tipo: "CREDITO", valor: 100 },
  { tipo: "DEBITO", valor: 100 }
]));
// { saldo: 0, debitosRecusados: 0 }


// Teste adicional: débito sem saldo suficiente.
console.log(processarCarteira([
  { tipo: "CREDITO", valor: 50 },
  { tipo: "DEBITO", valor: 60 }
]));
// { saldo: 50, debitosRecusados: 1 }
