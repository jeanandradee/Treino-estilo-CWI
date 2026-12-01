/* ========================================
   B1 — AQUECIMENTO PRÁTICO | CWI
   ========================================
   Q1 — INTERCALADOR DE EVENTOS
   Crie uma função intercalarEventos(listaA, listaB).
   Cada lista contém objetos com:
   - minuto: momento em que o evento aconteceu.
   - descricao: descrição do evento.
   As duas listas já estão ordenadas pelo minuto,
   em ordem crescente.
   Retorne uma nova lista com todos os eventos
   organizados cronologicamente.
   REGRAS:
   - Não modifique as listas originais.
   - Em caso de minutos iguais, priorize o evento
     que veio da listaA.
   - Preserve todos os eventos.
   - Não utilize sort().
   ======================================== */

function intercalarEventos(listaA, listaB) {
  let resultado = [];

  let i = 0;
  let j = 0;

  for (; i < listaA.length && j < listaB.length;) {
    if (listaA[i].minuto <= listaB[j].minuto) {
      resultado.push(listaA[i]);
      i++;
    } else {
      resultado.push(listaB[j]);
      j++;
    }
  }

  for (; i < listaA.length; i++) {
    resultado.push(listaA[i]);
  }

  for (; j < listaB.length; j++) {
    resultado.push(listaB[j]);
  }

  return resultado;
}

console.log(intercalarEventos(
 [ { minuto: 2, descricao: "Login" },{ minuto: 5, descricao: "Compra" }, { minuto: 8, descricao: "Logout" }],
 [{ minuto: 1, descricao: "Cadastro" },{ minuto: 5, descricao: "Pagamento" }, { minuto: 7, descricao: "Email" }]));

// Esperado: [ { minuto: 1, descricao: "Cadastro" }, { minuto: 2, descricao: "Login" }, 
// { minuto: 5, descricao: "Compra" }, { minuto: 5, descricao: "Pagamento" }, 
// { minuto: 7, descricao: "Email" }, { minuto: 8, descricao: "Logout" } ]

console.log(intercalarEventos([{ minuto: 3, descricao: "A" }],
[{ minuto: 3, descricao: "B" },{ minuto: 4, descricao: "C" }]));
// Esperado: [ { minuto: 3, descricao: "A" }, { minuto: 3, descricao: "B" }, { minuto: 4, descricao: "C" } ]

console.log(intercalarEventos([], [{ minuto: 1, descricao: "Único" }]));
// Esperado: [{ minuto: 1, descricao: "Único" }]


/* ========================================
   Q2 — TRANSPOSIÇÃO DE MATRIZ
   Crie uma função transporMatriz(matriz).
   A função recebe uma matriz de números
   e deve retornar sua matriz transposta.
   A transposição transforma as linhas em colunas
   e as colunas em linhas.
   REGRAS:
   - Não modifique a matriz original.
   - Considere matrizes retangulares.
   - Se a matriz estiver vazia, retorne [].
   - Não utilize métodos prontos para transposição.

   ======================================== */

function transporMatriz(matriz) {
  if (matriz.length === 0) {
    return [];
  }

  let resultado = [];

  for (let coluna = 0; coluna < matriz[0].length; coluna++) {
    let novaLinha = [];

    for (let linha = 0; linha < matriz.length; linha++) {
      novaLinha.push(matriz[linha][coluna]);
    }

    resultado.push(novaLinha);
  }

  return resultado;
}

console.log(transporMatriz([ [1, 2, 3], [4, 5, 6] ]));
// Esperado: [ [1, 4], [2, 5], [3, 6] ]
console.log(transporMatriz([ [7, 8], [9, 10], [11, 12] ]));
// Esperado: [ [7, 9, 11], [8, 10, 12] ]
console.log(transporMatriz([ [5] ]));
// Esperado: [[5]]
console.log(transporMatriz([]));
// Esperado: []


/* ========================================
   Q3 — INTERPRETADOR DE CONFIGURAÇÕES
   Crie uma função interpretarConfiguracao(texto).
   A função recebe uma string contendo campos
   separados por "|".
   Cada campo segue o formato:
   chave=valor
   Retorne um objeto com as chaves e valores
   encontrados.
   REGRAS:
   - Campos sem "=" devem ser ignorados.
   - Espaços antes e depois da chave e do valor
     devem ser removidos.
   - Valores "true" e "false" devem virar booleanos.
   - Valores numéricos inteiros devem virar números.
   - Os demais valores permanecem strings.
   - Se uma chave aparecer mais de uma vez,
     considere o último valor.
   - Se o texto estiver vazio, retorne {}.

   ======================================== */

function interpretarConfiguracao(texto) {
  if (texto.trim() === "") {
    return {};
  }

  let campos = texto.split("|");
  let resultado = {};

  for (let i = 0; i < campos.length; i++) {
    let campo = campos[i];

    if (!campo.includes("=")) {
      continue;
    }

    let partes = campo.split("=");

    let chave = partes[0].trim();
    let valor = partes.slice(1).join("=").trim();

    if (valor === "true") {
      valor = true;
    } else if (valor === "false") {
      valor = false;
    } else if (valor !== "" && Number.isInteger(Number(valor))) {
      valor = Number(valor);
    }

    resultado[chave] = valor;
  }

  return resultado;
}

console.log(interpretarConfiguracao("nome=Ana|idade=25|ativo=true|pontos=10"));
// Esperado: { nome: "Ana", idade: 25, ativo: true, pontos: 10 }

console.log(interpretarConfiguracao("modo=teste|tentativas=3|ativo=false|tentativas=5"));
// Esperado: { modo: "teste", tentativas: 5, ativo: false }

console.log(interpretarConfiguracao( "nome = Carlos | nivel = avancado | invalido | nota = 8.5"));
// Esperado: { nome: "Carlos", nivel: "avancado", nota: "8.5" }

console.log(interpretarConfiguracao("")); // Esperado: {}


/* ========================================
   Q4 — DISTRIBUIDOR DE PACOTES
   Crie uma função distribuirPacotes(total, capacidade).
   A função recebe:
   - total: quantidade total de itens.
   - capacidade: quantidade máxima de itens
     que cabe em cada pacote.
   Retorne um objeto contendo:
   - pacotesCompletos: quantidade de pacotes
     preenchidos completamente.
   - itensRestantes: quantidade de itens
     que sobraram.
   - totalPacotes: quantidade total de pacotes
     necessários.
   REGRAS:
   - Cada pacote deve respeitar a capacidade.
   - Se houver sobra, ela deve formar um pacote
     adicional.
   - Se não houver itens, nenhum pacote será criado.
   - Considere apenas valores inteiros não negativos
     para total e capacidade.
   - Se total for negativo ou capacidade for menor
     ou igual a zero, retorne null.
   ======================================== */

function distribuirPacotes(total, capacidade) {
  if (total < 0 || capacidade <= 0) {
    return null;
  }

  const pacotesCompletos = Math.floor(total / capacidade);
  const itensRestantes = total % capacidade;

  let totalPacotes = pacotesCompletos;

  if (itensRestantes > 0) {
    totalPacotes++;
  }

  return {
    pacotesCompletos,
    itensRestantes,
    totalPacotes
  };
}

console.log(distribuirPacotes(23, 5));  // { pacotesCompletos: 4, itensRestantes: 3, totalPacotes: 5 }
console.log(distribuirPacotes(20, 5));  // { pacotesCompletos: 4, itensRestantes: 0, totalPacotes: 4 }
console.log(distribuirPacotes(0, 5));   // { pacotesCompletos: 0, itensRestantes: 0, totalPacotes: 0 }
console.log(distribuirPacotes(7, 10));  // { pacotesCompletos: 0, itensRestantes: 7, totalPacotes: 1 }
console.log(distribuirPacotes(10, 0));  // Esperado: null