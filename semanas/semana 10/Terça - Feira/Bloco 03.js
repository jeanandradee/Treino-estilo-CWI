/* ========================================
   B3 — CAÇA-BUG | CWI
   ========================================
   Q1 — PROCESSAMENTO DE PEDIDOS
   O código deveria calcular o valor total dos
   pedidos aprovados e a quantidade de pedidos
   recusados.
   Um pedido é aprovado quando:
   - possui status "aprovado";
   - possui valor maior que zero.
   Identifique e corrija os erros.

   ======================================== */

function analisarPedidos(pedidos) {
  let totalAprovado = 0;
  let recusados = 0;

  // ERRO 1: O correto é usar < em vez de <=.
  // O índice não pode ultrapassar a última posição do array.
  for (let i = 0; i < pedidos.length; i++) {
    let pedido = pedidos[i];

    // ERRO 2: O código usava || (OU).
    // O correto é && (E), pois as duas condições
    // precisam ser verdadeiras para aprovar o pedido.
    if (
      pedido.status === "aprovado" &&
      pedido.valor > 0
    ) {
      totalAprovado += pedido.valor;
    } else {
      recusados++;
    }
  }

  return {
    totalAprovado,
    recusados
  };
}

console.log(analisarPedidos([ { status: "aprovado", valor: 100 }, { status: "recusado", valor: 50 },
 { status: "aprovado", valor: 0 }, { status: "aprovado", valor: 80 } ]));
// Esperado: { totalAprovado: 180, recusados: 2 }


/* ========================================
   Q2 — CONTADOR DE SEQUÊNCIAS
   O código deveria encontrar a maior quantidade
   de números iguais consecutivos em um array.
   Identifique e corrija os erros.
   ======================================== */

function maiorRepeticao(numeros) {
  // Se o array estiver vazio, retorna zero.
  if (numeros.length === 0) {
    return 0;
  }

  // ERRO 1: O contador deve começar em 1,
  // pois o primeiro número já conta como uma ocorrência.
  let atual = 1;

  // ERRO 2: O maior também deve começar em 1,
  // pois existe pelo menos um número no array.
  let maior = 1;

  for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] === numeros[i - 1]) {
      // Se o número atual for igual ao anterior,
      // aumenta a quantidade de números consecutivos.
      atual++;
    } else {
      // ERRO 3: O correto é voltar para 1,
      // pois o número atual inicia uma nova sequência.
      atual = 1;
    }

    // Verifica se a sequência atual é maior que a anterior.
    if (atual > maior) {
      maior = atual;
    }
  }

  return maior;
}

console.log(maiorRepeticao([4, 4, 4, 2, 2, 7]));     // Esperado: 3
console.log(maiorRepeticao([1, 2, 3, 4]));           // Esperado: 1
console.log(maiorRepeticao([8, 8, 8, 8]));           // Esperado: 4
console.log(maiorRepeticao([]));                     // Esperado: 0


/* ========================================
   Q3 — VALIDAÇÃO DE RESERVAS
   Uma plataforma recebe uma lista de reservas.
   Cada reserva possui:
   - cliente
   - inicio
   - fim
   O código deveria identificar quantas reservas
   são válidas.
   Uma reserva é válida quando:
   - cliente não está vazio;
   - inicio e fim são números;
   - inicio é menor que fim;
   - os horários são positivos.
   Identifique e corrija os erros.
   ======================================== */

function contarReservasValidas(reservas) {
  let quantidade = 0;

  for (let i = 0; i < reservas.length; i++) {
    let reserva = reservas[i];

    if (
      // ERRO 1: Verifica se cliente é uma string
      // e se não está vazio ou preenchido apenas com espaços.
      typeof reserva.cliente === "string" &&
      reserva.cliente.trim() !== "" &&

      // Verifica se inicio e fim são números.
      typeof reserva.inicio === "number" &&
      typeof reserva.fim === "number" &&

      // ERRO 2: A comparação estava invertida.
      // O correto é inicio < fim.
      reserva.inicio < reserva.fim &&

      // ERRO 3: O enunciado pede horários positivos.
      // Por isso, usamos > 0 em vez de >= 0.
      reserva.inicio > 0 &&
      reserva.fim > 0
    ) {
      quantidade++;
    }
  }

  return quantidade;
}

console.log(contarReservasValidas([
  { cliente: "Ana", inicio: 8, fim: 10 },
  { cliente: "Joao", inicio: 14, fim: 12 },
  { cliente: "", inicio: 9, fim: 11 },
  { cliente: "Maria", inicio: 0, fim: 5 },
  { cliente: "Carlos", inicio: 10, fim: 12 }
]));

// Esperado seguindo as regras do enunciado: 2
// Observação: o resultado original indicava 3,
// mas Maria possui horário inicial igual a zero.
// Como zero não é positivo, ela deve ser considerada inválida.


/* ========================================
   Q4 — CÁLCULO DE FATURAMENTO
   Uma loja recebe uma lista de vendas.
   Cada venda possui:
   - produto
   - quantidade
   - precoUnitario
   O código deveria calcular:
   - faturamento total;
   - quantidade total de itens vendidos;
   - quantidade de vendas inválidas.
   Uma venda é inválida quando:
   - quantidade é menor ou igual a zero;
   - preço unitário é menor ou igual a zero;
   - produto está vazio.
   Identifique e corrija os erros.
   ======================================== */

function analisarFaturamento(vendas) {
  let faturamento = 0;
  let itensVendidos = 0;
  let vendasInvalidas = 0;

  for (let i = 0; i < vendas.length; i++) {
    let venda = vendas[i];

    // ERRO 1: O código utilizava && (E).
    // O correto é || (OU), pois basta uma condição
    // ser verdadeira para a venda ser inválida.
    if (
      venda.quantidade <= 0 ||
      venda.precoUnitario <= 0 ||
      venda.produto === ""
    ) {
      vendasInvalidas++;

      // Ignora a venda inválida e vai para a próxima.
      continue;
    }

    // ERRO 2: O código utilizava + (soma).
    // O correto é * (multiplicação).
    // Faturamento = quantidade x preço unitário.
    faturamento += venda.quantidade * venda.precoUnitario;

    // Soma a quantidade total de itens vendidos.
    itensVendidos += venda.quantidade;
  }

  return {
    faturamento,
    itensVendidos,
    vendasInvalidas
  };
}

console.log(analisarFaturamento([
  { produto: "Teclado", quantidade: 2, precoUnitario: 100 },
  { produto: "Mouse", quantidade: 3, precoUnitario: 50 },
  { produto: "", quantidade: 1, precoUnitario: 30 },
  { produto: "Monitor", quantidade: 0, precoUnitario: 500 }
]));

// Esperado: { faturamento: 350, itensVendidos: 5, vendasInvalidas: 2 }