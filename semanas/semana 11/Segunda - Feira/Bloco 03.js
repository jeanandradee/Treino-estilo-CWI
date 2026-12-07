/* ========================================
   B3 — CAÇA-BUG | CWI
   SEMANA DA SELETIVA
   ========================================
   INSTRUÇÕES
   - Todos os códigos possuem erros.
   - Identifique e corrija os problemas.
   - Preserve a finalidade original.
   - Evite reescrever tudo desnecessariamente.
   - Explique o motivo de cada correção.
   - Teste também situações que possam aparecer
     nos testes ocultos.
   ========================================
   Q1 — FILA DE IMPRESSÃO
   ========================================
Uma impressora recebe uma lista de documentos.
Cada documento possui um nome e uma quantidade
de páginas.
A função deve:
- Processar somente documentos com nome válido
  e páginas maiores que zero.
- Contabilizar o total de páginas impressas.
- Retornar a quantidade de documentos processados.
- Ignorar documentos inválidos.
*/

function processarImpressao(documentos) {
  let paginasImpressas = 0;
  let processados = 0;

  // ERRO: <= acessava uma posição inexistente.
  // CORREÇÃO: utilizar <.
  for (let i = 0; i < documentos.length; i++) {
    let documento = documentos[i];

    // ERRO: aceitava páginas iguais a zero.
    // CORREÇÃO: verificar se são maiores que zero.
    // Também verificamos se documento e nome são válidos.
    if (
      documento &&
      typeof documento.nome === "string" &&
      documento.nome.trim() !== "" &&
      typeof documento.paginas === "number" &&
      Number.isFinite(documento.paginas) &&
      documento.paginas > 0
    ) {
      paginasImpressas += documento.paginas;
      processados++;
    }
  }

  return {
    paginasImpressas,
    processados
  };
}

console.log(processarImpressao([
  { nome: "Relatorio", paginas: 10 },
  { nome: "Contrato", paginas: 5 },
  { nome: "", paginas: 8 },
  { nome: "Manual", paginas: 0 }
]));
// { paginasImpressas: 15, processados: 2 }


/* ========================================
   Q2 — CONVERSOR DE TEMPO
   ========================================
Uma função recebe uma quantidade de segundos
e deve converter para horas, minutos e segundos
restantes.
REGRAS:
- A entrada deve ser um número inteiro não negativo.
- Entradas inválidas retornam null.
- O resultado deve conter horas, minutos e segundos.
*/

function converterTempo(totalSegundos) {

  // ERRO: faltava verificar se o número era inteiro.
  // CORREÇÃO: validar tipo, número finito e inteiro.
  if (
    typeof totalSegundos !== "number" ||
    !Number.isFinite(totalSegundos) ||
    !Number.isInteger(totalSegundos) ||
    totalSegundos < 0
  ) {
    return null;
  }

  let horas = Math.floor(totalSegundos / 3600);

  // ERRO: dividir diretamente por 60 não retirava as horas.
  // CORREÇÃO: utilizar o resto da divisão por 3600.
  let minutos = Math.floor((totalSegundos % 3600) / 60);
  let segundos = totalSegundos % 60;

  return {
    horas,
    minutos,
    segundos
  };
}

console.log(converterTempo(3675));    // { horas: 1, minutos: 1, segundos: 15 }
console.log(converterTempo(59));      // { horas: 0, minutos: 0, segundos: 59 }
console.log(converterTempo(-10));     // null
console.log(converterTempo(10.5));    // null


/* ========================================
   Q3 — LEITOR DE COMANDOS
   ========================================
Um sistema recebe comandos e deve executar
operações sobre um valor inicial.
COMANDOS PERMITIDOS:
- SOMAR: adiciona o valor informado.
- SUBTRAIR: subtrai o valor informado.
- DOBRAR: multiplica o valor atual por 2.
Comandos desconhecidos devem ser ignorados.
*/

function executarComandos(valorInicial, comandos) {
  let resultado = valorInicial;

  for (let comando of comandos) {
    switch (comando.tipo) {
      case "SOMAR":
        resultado += comando.valor;
        break;

      case "SUBTRAIR":
        // ERRO: estava utilizando +=.
        // CORREÇÃO: utilizar -= para subtrair.
        resultado -= comando.valor;
        break;

      case "DOBRAR":
        // ERRO: multiplicava pelo comando.valor.
        // CORREÇÃO: DOBRAR significa multiplicar por 2.
        resultado *= 2;
        break;
    }
  }

  return resultado;
}

console.log(executarComandos(10, [
  { tipo: "SOMAR", valor: 5 },
  { tipo: "SUBTRAIR", valor: 3 },
  { tipo: "DOBRAR" },
  { tipo: "INVALIDO", valor: 100 }
]));
// 24


/* ========================================
   Q4 — ANÁLISE DE CAMINHO
   ========================================
Um robô percorre uma sequência de posições
em um mapa.
Cada posição é representada por um objeto {x, y}.
A função deve:
- Calcular a distância total percorrida entre
  posições consecutivas.
- Usar distância Manhattan:
  |x2 - x1| + |y2 - y1|.
- Retornar zero se houver menos de duas posições.
- Ignorar posições inválidas e não calcular
  deslocamentos que envolvam posições inválidas.
*/

function calcularDistancia(caminho) {
  let distancia = 0;

  // CORREÇÃO: tratar caminhos inválidos ou
  // com menos de duas posições.
  if (!Array.isArray(caminho) || caminho.length < 2) {
    return 0;
  }

  for (let i = 1; i < caminho.length; i++) {
    let atual = caminho[i];
    let anterior = caminho[i - 1];

    // ERRO: verificava somente a posição atual.
    // CORREÇÃO: verificar a atual e a anterior.
    // Number.isFinite também rejeita NaN e Infinity.
    if (
      !atual ||
      !anterior ||
      !Number.isFinite(atual.x) ||
      !Number.isFinite(atual.y) ||
      !Number.isFinite(anterior.x) ||
      !Number.isFinite(anterior.y)
    ) {
      continue;
    }

    distancia += Math.abs(atual.x - anterior.x)
               + Math.abs(atual.y - anterior.y);
  }

  return distancia;
}

console.log(calcularDistancia([
  { x: 0, y: 0 },
  { x: 3, y: 0 },
  { x: 3, y: 4 }
]));
// 7

console.log(calcularDistancia([
  { x: 0, y: 0 }
]));
// 0

// TESTE EXTRA: posição inválida no meio.
console.log(calcularDistancia([
  { x: 0, y: 0 },
  null,
  { x: 3, y: 4 }
]));
// 0