/* ========================================
   B2 — DESAFIOS DE IMPLEMENTAÇÃO
   ========================================
   Q1 — AUDITORIA DE ACESSOS
   Uma plataforma armazena os acessos dos usuários
   durante o dia.
   Cada registro possui:
   - usuario
   - horario (formato HH:MM)
   - acao ("entrada" ou "saida")
   Implemente uma função que receba os registros
   e identifique quantos usuários tiveram pelo menos
   uma entrada e uma saída.
   Retorne um objeto contendo:
   - usuariosValidos: quantidade de usuários que
     possuem os dois tipos de registro.
   - usuariosIncompletos: quantidade de usuários
     que possuem apenas um dos tipos.
   Considere que um usuário pode aparecer várias
   vezes e em qualquer ordem.
   ======================================== */

function auditarAcessos(registros) {
  let usuarios = {};

  for (let i = 0; i < registros.length; i++) {
    let usuario = registros[i].usuario;
    let acao = registros[i].acao;

    if (!usuarios[usuario]) {
      usuarios[usuario] = {
        entrada: false,
        saida: false
      };
    }

    if (acao === "entrada") {
      usuarios[usuario].entrada = true;
    }

    if (acao === "saida") {
      usuarios[usuario].saida = true;
    }
  }

  let usuariosValidos = 0;
  let usuariosIncompletos = 0;

  for (let usuario in usuarios) {
    if (usuarios[usuario].entrada && usuarios[usuario].saida) {
      usuariosValidos++;
    } else {
      usuariosIncompletos++;
    }
  }

  return {
    usuariosValidos,
    usuariosIncompletos
  };
}

console.log(auditarAcessos([
  { usuario: "Ana", horario: "08:00", acao: "entrada" },
  { usuario: "Joao", horario: "08:15", acao: "entrada" },
  { usuario: "Ana", horario: "17:00", acao: "saida" },
  { usuario: "Maria", horario: "09:00", acao: "entrada" },
  { usuario: "Joao", horario: "18:00", acao: "saida" }
]));
// Esperado: { usuariosValidos: 2, usuariosIncompletos: 1 }


/* ========================================
   Q2 — NORMALIZADOR DE DADOS
   Um sistema recebe códigos de identificação
   escritos em formatos diferentes.
   Implemente uma função normalizarCodigos(codigos).
   A função deve:
   - Remover espaços no início e no final.
   - Converter todas as letras para maiúsculas.
   - Remover hífens e espaços internos.
   - Ignorar códigos vazios após a normalização.
   - Eliminar duplicados, preservando a primeira
     ocorrência.
   - Retornar um novo array.
   ======================================== */

function normalizarCodigos(codigos) {
  let resultado = [];

  for (let i = 0; i < codigos.length; i++) {
    let codigo = codigos[i];

    codigo = codigo.trim();
    codigo = codigo.toUpperCase();
    codigo = codigo.replace(/[- ]/g, "");

    if (codigo === "") {
      continue;
    }

    if (!resultado.includes(codigo)) {
      resultado.push(codigo);
    }
  }

  return resultado;
}

console.log(normalizarCodigos([ " ab-123 ", "AB123", " xy 45 ", "", "XY-45", " cd-789 " ]));
// Esperado: ["AB123", "XY45", "CD789"]


/* ========================================
   Q3 — CONTROLE DE VAGAS
   Um estacionamento possui vagas numeradas.
   O estado de cada vaga é representado por:
   - 0: livre.
   - 1: ocupada.
   Implemente uma função localizarVagas(vagas, quantidade).
   Ela deve encontrar a primeira sequência
   de vagas livres consecutivas com tamanho
   suficiente para receber a quantidade solicitada.
   Retorne o índice inicial da sequência encontrada.
   Caso não exista espaço suficiente, retorne -1.
   REGRAS:
   - A busca começa pelo índice zero.
   - A sequência deve ser consecutiva.
   - Não modifique o array original.
   ======================================== */

function localizarVagas(vagas, quantidade) {
  let contador = 0;
  let inicio = 0;

  for (let i = 0; i < vagas.length; i++) {
    if (vagas[i] === 0) {
      if (contador === 0) {
        inicio = i;
      }

      contador++;

      if (contador === quantidade) {
        return inicio;
      }
    } else {
      contador = 0;
    }
  }

  return -1;
}

console.log(localizarVagas([1, 0, 0, 0, 1, 0], 2)); // Esperado: 1
console.log(localizarVagas([1, 0, 1, 0, 1, 0], 2)); // Esperado: -1
console.log(localizarVagas([0, 0, 0, 0], 3));       // Esperado: 0
console.log(localizarVagas([1, 1, 0, 0], 2));       // Esperado: 2


/* ========================================
   Q4 — PROCESSADOR DE TRANSAÇÕES
   Uma carteira digital recebe uma sequência
   de transações.
   Cada transação possui:
   - tipo: "credito" ou "debito".
   - valor: valor movimentado.
   Implemente uma função processarTransacoes(
     saldoInicial,
     transacoes
   ).
   O sistema deve processar as transações na ordem
   recebida e retornar um objeto contendo:
   - saldoFinal
   - transacoesAprovadas
   - transacoesRecusadas
   REGRAS:
   - Créditos aumentam o saldo.
   - Débitos só são aprovados quando existe saldo
     suficiente.
   - Valores menores ou iguais a zero são recusados.
   - Tipos desconhecidos são recusados.
   - Uma transação recusada não altera o saldo.
   - O saldo inicial não pode ser negativo;
     nesse caso, retorne null.
   ======================================== */

function processarTransacoes(saldoInicial, transacoes) {
  if (saldoInicial < 0) {
    return null;
  }

  let saldoFinal = saldoInicial;
  let transacoesAprovadas = 0;
  let transacoesRecusadas = 0;

  for (let i = 0; i < transacoes.length; i++) {
    let tipo = transacoes[i].tipo;
    let valor = transacoes[i].valor;

    if (valor <= 0) {
      transacoesRecusadas++;
      continue;
    }

    if (tipo === "credito") {
      saldoFinal += valor;
      transacoesAprovadas++;
    } else if (tipo === "debito") {
      if (saldoFinal >= valor) {
        saldoFinal -= valor;
        transacoesAprovadas++;
      } else {
        transacoesRecusadas++;
      }
    } else {
      transacoesRecusadas++;
    }
  }

  return {
    saldoFinal,
    transacoesAprovadas,
    transacoesRecusadas
  };
}

console.log(processarTransacoes(100, [ { tipo: "credito", valor: 50 },  { tipo: "debito", valor: 30 },
 { tipo: "debito", valor: 200 }, { tipo: "credito", valor: 20 }]));
// Esperado: { saldoFinal: 140, transacoesAprovadas: 3, transacoesRecusadas: 1 }

console.log(processarTransacoes(50, [ { tipo: "debito", valor: 50 }, { tipo: "debito", valor: 1 },
 { tipo: "credito", valor: 0 }, { tipo: "transferencia", valor: 10 } ]));
// Esperado: { saldoFinal: 0, transacoesAprovadas: 1, transacoesRecusadas: 3 }