/* ========================================
   B5 — DESAFIO FINAL INTEGRADO | CWI
   ========================================
   Q1 — CENTRAL DE MISSÕES ESPACIAIS
Uma central espacial recebe uma lista de missões
realizadas por diferentes exploradores.
Cada missão possui o seguinte formato:
{
  explorador: "Lia",
  planeta: "Marte",
  sucesso: true,
  energia: 30
}
REGRAS:
1. Cada missão bem-sucedida concede 10 pontos
   ao explorador.
2. Uma missão malsucedida não concede pontos
   e consome a energia informada.
3. Uma missão bem-sucedida recupera 5 unidades
   de energia, independentemente do campo energia.
4. Cada explorador começa com 100 unidades de energia.
5. Se a energia de um explorador chegar a zero
   ou ficar negativa, ele não poderá participar
   das próximas missões.
6. Missões de exploradores sem energia devem
   ser ignoradas e não podem alterar os resultados.
7. A função deve retornar um objeto contendo:
{
  exploradores: {
    Lia: {
      pontos: 20,
      energia: 75,
      missoesConcluidas: 2
    }
  },
  melhorExplorador: "Lia"
}
8. O melhor explorador será aquele que possuir
   mais pontos.
9. Se dois ou mais exploradores terminarem com
   a mesma pontuação máxima, retorne "Empate".
10. Se não houver missões, retorne null.
11. Missões com energia negativa ou igual a zero
    devem ser ignoradas.
*/
function processarMissoes(missoes) {

  // Verifica se o array está vazio.
  // Se não houver missões, retorna null.
  if (missoes.length === 0) {
    return null;
  }

  // Objeto que armazenará os dados de cada explorador.
  const exploradores = {};

  // Percorre cada missão dentro do array.
  for (let missao of missoes) {

    // Extrai as propriedades do objeto da missão.
    const { explorador, sucesso, energia } = missao;

    // Ignora missões com energia negativa ou igual a zero.
    if (energia <= 0) {
      continue;
    }

    // Verifica se o explorador ainda não existe no objeto.
    // Se não existir, cria seu registro inicial.
    if (exploradores[explorador] === undefined) {

      exploradores[explorador] = {
        pontos: 0,
        energia: 100,
        missoesConcluidas: 0
      };

    }

    // Verifica se o explorador ainda possui energia.
    // Se estiver zerada ou negativa, ignora a missão.
    if (exploradores[explorador].energia <= 0) {
      continue;
    }

    // Se a missão for bem-sucedida:
    if (sucesso === true) {

      // Adiciona 10 pontos ao explorador.
      exploradores[explorador].pontos += 10;

      // Recupera 5 unidades de energia.
      exploradores[explorador].energia += 5;

      // Adiciona uma missão concluída.
      exploradores[explorador].missoesConcluidas++;

    } else {

      // Se a missão falhar, desconta a energia informada.
      exploradores[explorador].energia -= energia;

    }
  }

  // Obtém os nomes de todos os exploradores registrados.
  const nomesExploradores = Object.keys(exploradores);

  // Variável para armazenar o nome do melhor explorador.
  let melhorExplorador = nomesExploradores[0];

  // Variável para armazenar a maior pontuação encontrada.
  let maiorPontuacao = exploradores[melhorExplorador].pontos;

  // Verifica se existe empate na maior pontuação.
  let empate = false;

  // Percorre os nomes dos exploradores.
  for (let nome of nomesExploradores) {

    // Obtém a pontuação do explorador atual.
    const pontosAtuais = exploradores[nome].pontos;

    // Se encontrar uma pontuação maior, atualiza o vencedor.
    if (pontosAtuais > maiorPontuacao) {

      maiorPontuacao = pontosAtuais;
      melhorExplorador = nome;

      // Uma nova maior pontuação elimina o empate anterior.
      empate = false;

    } else if (
      pontosAtuais === maiorPontuacao &&
      nome !== melhorExplorador
    ) {

      // Se outro explorador possuir a mesma pontuação máxima,
      // registra que existe um empate.
      empate = true;

    }
  }

  // Se houver empate na maior pontuação, retorna "Empate".
  if (empate) {
    return "Empate";
  }

  // Retorna o objeto final com os exploradores
  // e o nome do melhor explorador.
  return {
    exploradores: exploradores,
    melhorExplorador: melhorExplorador
  };
}

const missoes = [
  { explorador: "Lia", planeta: "Marte", sucesso: true, energia: 30 },
  { explorador: "Noah", planeta: "Venus", sucesso: false, energia: 40 },
  { explorador: "Lia", planeta: "Jupiter", sucesso: true, energia: 20 },
  { explorador: "Noah", planeta: "Saturno", sucesso: true, energia: 15 },
  { explorador: "Bia", planeta: "Netuno", sucesso: false, energia: 100 },
  { explorador: "Bia", planeta: "Urano", sucesso: true, energia: 10 }
];

console.log(processarMissoes(missoes));

/*
Resultado esperado:

{
  exploradores: {
    Lia: {
      pontos: 20,
      energia: 110,
      missoesConcluidas: 2
    },
    Noah: {
      pontos: 10,
      energia: 65,
      missoesConcluidas: 1
    },
    Bia: {
      pontos: 10,
      energia: 5,
      missoesConcluidas: 1
    }
  },
  melhorExplorador: "Lia"
}
*/