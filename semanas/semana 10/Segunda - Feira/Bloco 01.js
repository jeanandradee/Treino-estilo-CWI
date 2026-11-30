/* ========================================
   B1 — DESAFIOS CWI
   ========================================
   Q1 — ENCONTRE O INTERVALO DO ALVO
   Crie uma função encontrarIntervalo(nums, target).
   Receba um array ordenado em ordem crescente
   e um valor target.
   Retorne um array com:
   - O primeiro índice em que target aparece.
   - O último índice em que target aparece.
   Se o valor não existir, retorne [-1, -1].
   ======================================== */

function encontrarIntervalo(nums, target) {
  let inicio = -1;
  let fim = -1;

  for (let i = 0; i < nums.length; i++) {
    if (inicio === -1 && nums[i] === target) {
      inicio = i;
    } 

    if (nums[i] === target) {
      fim = i;
    }
  }

  return [ inicio, fim ];
}

console.log(encontrarIntervalo([2, 4, 4, 4, 7], 4));    // Esperado: [1, 3]
console.log(encontrarIntervalo([1, 2, 3, 5], 4));       // Esperado: [-1, -1]
console.log(encontrarIntervalo([5, 5, 5, 5], 5));       // Esperado: [0, 3]
console.log(encontrarIntervalo([], 3));                 // Esperado: [-1, -1]
console.log(encontrarIntervalo([1, 2, 3, 4, 5], 1));    // Esperado: [0, 0]


/* ========================================
   Q2 — POSIÇÃO DE INSERÇÃO
   Crie uma função buscarPosicao(nums, target).
   Receba um array ordenado sem valores repetidos
   e um número target.
   Retorne:
   - O índice do target, caso ele exista.
   - Caso contrário, o índice onde ele deveria
     ser inserido para manter a ordem crescente.
   ======================================== */

function buscarPosicao(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] >= target) {
      return i;
    }
  }

  return nums.length;
}

console.log(buscarPosicao([1, 3, 5, 6], 5));        // Esperado: 2
console.log(buscarPosicao([1, 3, 5, 6], 2));        // Esperado: 1
console.log(buscarPosicao([1, 3, 5, 6], 7));        // Esperado: 4
console.log(buscarPosicao([1, 3, 5, 6], 0));        // Esperado: 0
console.log(buscarPosicao([], 4));                  // Esperado: 0


/* ========================================
   Q3 — EXISTE UM PAR COM ESSA SOMA?
   Crie uma função existeParComSoma(nums, target).
   Receba um array de números ordenado em ordem
   crescente e um valor target.
   Retorne true se existirem dois elementos
   de índices diferentes cuja soma seja igual
   ao target.
   REGRAS:
   - Não utilize o mesmo elemento duas vezes.
   - O array pode estar vazio.
   - Os números podem ser negativos.
   - Não modifique o array original.
   ======================================== */

function existeParComSoma(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return true;
      }
    }
  }

  return false;
}

console.log(existeParComSoma([1, 2, 4, 6, 8], 10));     // Esperado: true
console.log(existeParComSoma([1, 2, 3, 4], 20));        // Esperado: false
console.log(existeParComSoma([-5, -2, 0, 3, 7], 2));    // Esperado: true
console.log(existeParComSoma([4], 8));                  // Esperado: false
console.log(existeParComSoma([], 5));                   // Esperado: false
console.log(existeParComSoma([2, 2], 4));               // Esperado: true


/* ========================================
   Q4 — BUSCA EM MATRIZ ORDENADA
   Crie uma função buscarNaMatriz(matriz, target).
   Você recebe uma matriz na qual:
   - Cada linha está ordenada em ordem crescente.
   - O primeiro elemento de cada linha é maior
     que o último elemento da linha anterior.
   Retorne um array com a posição do elemento:
   [indiceLinha, indiceColuna]
   Se o elemento não existir, retorne [-1, -1].
   ======================================== */

function buscarNaMatriz(matriz, target) {
  for (let linha = 0; linha < matriz.length; linha++) {
    for (let coluna = 0; coluna < matriz[linha].length; coluna++) {
      if (matriz[linha][coluna] === target) {
        return [linha, coluna];
      }
    }
  }

  return [-1, -1];
}

const matriz1 = [
  [1, 3, 5],
  [7, 9, 11],
  [13, 15, 17]
];

console.log(buscarNaMatriz(matriz1, 9));        // Esperado: [1, 1]
console.log(buscarNaMatriz(matriz1, 13));       // Esperado: [2, 0]
console.log(buscarNaMatriz(matriz1, 4));        // Esperado: [-1, -1]
console.log(buscarNaMatriz(matriz1, 17));       // Esperado: [2, 2]
console.log(buscarNaMatriz([], 5));             // Esperado: [-1, -1]
console.log(buscarNaMatriz([[6]], 6));          // Esperado: [0, 0]