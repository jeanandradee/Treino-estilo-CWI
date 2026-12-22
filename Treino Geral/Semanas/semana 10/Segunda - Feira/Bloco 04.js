/* ========================================
   B4 — SIMULAÇÃO PRÁTICA CWI
   ========================================
   Q1 — VALIDADOR DE SENHA COM REGRAS
   Crie uma função validarSenhaAvancada(senha).
   A função recebe uma string e deve retornar
   um objeto contendo:
   - valida: indica se a senha é válida.
   - quantidadeCaracteres: tamanho da senha.
   - temMaiuscula: possui letra maiúscula?
   - temMinuscula: possui letra minúscula?
   - temNumero: possui pelo menos um número?
   - temEspecial: possui pelo menos um caractere
     especial.
   REGRAS:
   - A senha deve possuir pelo menos 8 caracteres.
   - Deve conter pelo menos uma letra maiúscula.
   - Deve conter pelo menos uma letra minúscula.
   - Deve conter pelo menos um número.
   - Deve conter pelo menos um caractere especial.
   - Considere como especial qualquer caractere
     que não seja letra ou número.
   - Espaços também contam como caracteres especiais.

   ======================================== */

function validarSenhaAvancada(senha) {
  let temMaiuscula = false;
  let temMinuscula = false;
  let temNumero = false;
  let temEspecial = false;

  for (let caractere of senha) {
    if (caractere.toUpperCase() !== caractere.toLowerCase()) {

      if (caractere === caractere.toUpperCase()) {
        temMaiuscula = true;
      } else {
        temMinuscula = true;
      }

    } else if (caractere >= "0" && caractere <= "9") {
      temNumero = true;

    } else {
      temEspecial = true;
    }
  }

  let quantidadeCaracteres = senha.length;

  let valida =
    quantidadeCaracteres >= 8 &&
    temMaiuscula &&
    temMinuscula &&
    temNumero &&
    temEspecial;

  return {
    valida,
    quantidadeCaracteres,
    temMaiuscula,
    temMinuscula,
    temNumero,
    temEspecial
  };
}

console.log(validarSenhaAvancada("Teste@123"));
// Esperado: { valida: true, quantidadeCaracteres: 9, temMaiuscula: true, 
// temMinuscula: true, temNumero: true, temEspecial: true }

console.log(validarSenhaAvancada("teste123"));
// Esperado: { valida: false, quantidadeCaracteres: 8, temMaiuscula: false, 
// temMinuscula: true, temNumero: true, temEspecial: false }

console.log(validarSenhaAvancada("ABC@1234"));
// Esperado: { valida: false, quantidadeCaracteres: 8, temMaiuscula: true, 
// temMinuscula: false, temNumero: true, temEspecial: true }

console.log(validarSenhaAvancada("Ab1@"));
// Esperado: { valida: false, quantidadeCaracteres: 4, temMaiuscula: true, 
// temMinuscula: true, temNumero: true, temEspecial: true }

console.log(validarSenhaAvancada(""));
// Esperado: { valida: false, quantidadeCaracteres: 0, temMaiuscula: false, 
// temMinuscula: false, temNumero: false, temEspecial: false }


/* ========================================
   Q2 — AGRUPADOR DE PRODUTOS
   Crie uma função agruparProdutos(produtos).
   A função recebe um array de objetos.
   Cada produto possui:
   - nome: nome do produto.
   - categoria: categoria do produto.
   - quantidade: quantidade disponível.
   Retorne um objeto no qual cada chave
   representa uma categoria e seu valor
   representa a soma das quantidades
   dos produtos daquela categoria.
   REGRAS:
   - Produtos da mesma categoria devem ser somados.
   - Considere os nomes das categorias exatamente
     como foram recebidos.
   - Não modifique o array original.
   - Se o array estiver vazio, retorne {}.
   ======================================== */

function agruparProdutos(produtos) {
  let agrupados = {};

  for (let { categoria, quantidade } of produtos) {

    if (!Object.hasOwn(agrupados, categoria)) {
      agrupados[categoria] = 0;
    }

    agrupados[categoria] += quantidade;
  }

  return agrupados;
}

console.log(agruparProdutos([{ nome: "Mouse", categoria: "Eletronicos", quantidade: 5 },
{ nome: "Teclado", categoria: "Eletronicos", quantidade: 3 },{ nome: "Caderno", categoria: "Papelaria", quantidade: 10 },
{ nome: "Caneta", categoria: "Papelaria", quantidade: 15 },{ nome: "Monitor", categoria: "Eletronicos", quantidade: 2 } ]));
// Esperado: { Eletronicos: 10, Papelaria: 25 }
console.log(agruparProdutos([{ nome: "Arroz", categoria: "Alimentos", quantidade: 20 },
{ nome: "Feijão", categoria: "Alimentos", quantidade: 12 }]));
// Esperado: { Alimentos: 32 }
console.log(agruparProdutos([ { nome: "Produto A", categoria: "A", quantidade: 0 },
{ nome: "Produto B", categoria: "B", quantidade: 7 } ]));
// Esperado: { A: 0, B: 7 }
console.log(agruparProdutos([]));
// Esperado: {}


/* ========================================
   Q3 — SIMULADOR DE ESTOQUE
   Crie uma função simularEstoque(estoque, operacoes).
   A função recebe:
   1. Um objeto estoque, no qual cada chave
      representa o nome de um produto e seu
      valor representa a quantidade disponível.
   2. Um array de operações. Cada operação possui:
      - tipo: "entrada" ou "saida".
      - produto: nome do produto.
      - quantidade: quantidade movimentada.
   Retorne um novo objeto contendo o estoque
   atualizado.
   REGRAS:
   - Entrada aumenta o estoque.
   - Saída diminui o estoque.
   - Não permita estoque negativo.
   - Operações inválidas devem ser ignoradas.
   - Uma operação com produto inexistente
     deve ser ignorada.
   - Não modifique o objeto original.
   - Não modifique o array de operações.

   ======================================== */

function simularEstoque(estoque, operacoes) {
  let atualizado = { ...estoque };

  for (let { tipo, produto, quantidade } of operacoes) {

    if (!Object.hasOwn(atualizado, produto)) {
      continue;
    }

    if (tipo === "entrada") {
      atualizado[produto] += quantidade;

    } else if (tipo === "saida") {

      if (atualizado[produto] - quantidade >= 0) {
        atualizado[produto] -= quantidade;
      }

    }
  }

  return atualizado;
}

console.log(simularEstoque(
  { Arroz: 20, Feijao: 10 },
  [
    { tipo: "entrada", produto: "Arroz", quantidade: 5 },
    { tipo: "saida", produto: "Feijao", quantidade: 3 },
    { tipo: "saida", produto: "Arroz", quantidade: 30 },
    { tipo: "entrada", produto: "Feijao", quantidade: 8 }
  ]
)); // Esperado: { Arroz: 25, Feijao: 15 }

console.log(simularEstoque(
  { A: 10, B: 5 },
  [
    { tipo: "saida", produto: "A", quantidade: 4 },
    { tipo: "saida", produto: "B", quantidade: 8 },
    { tipo: "entrada", produto: "C", quantidade: 10 },
    { tipo: "entrada", produto: "A", quantidade: 3 }
  ]
)); // Esperado: { A: 9, B: 5 }

console.log(simularEstoque(
  { Produto: 0 },
  [
    { tipo: "saida", produto: "Produto", quantidade: 1 },
    { tipo: "entrada", produto: "Produto", quantidade: 6 }
  ]
)); // Esperado: { Produto: 6 }

console.log(simularEstoque({}, []));
// Esperado: {}