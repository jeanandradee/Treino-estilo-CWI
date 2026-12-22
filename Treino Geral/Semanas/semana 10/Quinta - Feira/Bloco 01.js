/* ========================================
   B1 — AQUECIMENTO PRÁTICO | CWI
   ========================================
   INSTRUÇÕES:
   - Implemente as quatro funções.
   - Respeite todas as regras.
   - Observe os casos de teste.
   - Não utilize soluções prontas.
   ========================================
   Q1 — DISPUTA DE FOGUETES
   ========================================
Dois foguetes estão participando de uma disputa.
Cada um possui uma velocidade inicial.
Crie a função disputarFoguetes(velocidadeA, velocidadeB, impulso).
A função recebe:
- velocidadeA: velocidade inicial do foguete A.
- velocidadeB: velocidade inicial do foguete B.
- impulso: velocidade extra recebida pelo foguete B.
REGRAS:
- O impulso deve ser adicionado somente ao foguete B.
- O foguete com maior velocidade vence.
- Se as velocidades forem iguais, ocorre empate.
- Se algum valor for negativo, retorne "Dados invalidos".
RETORNOS:
- "Foguete A venceu"
- "Foguete B venceu"
- "Empate"
- "Dados invalidos"
*/

function disputarFoguetes(velocidadeA, velocidadeB, impulso) {

  if (velocidadeA < 0 || velocidadeB < 0 || impulso < 0) {
    return "Dados invalidos";
  }

  const velocidadeFogueteA = velocidadeA;
  const velocidadeFogueteB = velocidadeB + impulso;

  return velocidadeFogueteA > velocidadeFogueteB ? "Foguete A venceu" 
    : velocidadeFogueteB > velocidadeFogueteA ? "Foguete B venceu" : "Empate";
}

console.log(disputarFoguetes(100, 80, 30));         // "Foguete B venceu"
console.log(disputarFoguetes(100, 90, 5));          // "Foguete A venceu"
console.log(disputarFoguetes(100, 80, 20));         // "Empate"
console.log(disputarFoguetes(50, 60, -5));          // "Dados invalidos"


/* ========================================
   Q2 — CAIXA ELETRÔNICO
   ========================================
Um caixa eletrônico precisa verificar se pode
realizar um saque.
Crie a função realizarSaque(saldo, saque).
A função recebe:
- saldo: dinheiro disponível na conta.
- saque: valor solicitado pelo cliente.
REGRAS:
- Se o saldo ou o saque forem negativos,
  retorne "Valor invalido".
- Se o saque for maior que o saldo,
  retorne "Saldo insuficiente".
- Se o saque for igual ao saldo,
  retorne "Conta zerada".
- Caso contrário, retorne o saldo restante.
ATENÇÃO:
O saque de valor zero é permitido.
*/

function realizarSaque(saldo, saque) {

  if (saldo < 0 || saque < 0) {
    return "Valor invalido";
  } 

  const restante = saldo - saque;

  return restante < 0 ? "Saldo insuficiente" 
    : restante === 0 ? "Conta zerada" 
    : restante;
}

console.log(realizarSaque(200, 50));        // 150
console.log(realizarSaque(100, 100));       // "Conta zerada"
console.log(realizarSaque(80, 100));        // "Saldo insuficiente"
console.log(realizarSaque(50, 0));          // 50
console.log(realizarSaque(100, -10));       // "Valor invalido"


/* ========================================
   Q3 — DESAFIO DO ELEVADOR
   ========================================
Um elevador possui uma capacidade máxima de peso.
Antes de iniciar a viagem, ele precisa verificar
se está dentro do limite permitido.
Crie a função verificarElevador(pesoAtual, pesoPessoa).
A função recebe:
- pesoAtual: peso total das pessoas que já estão
  no elevador.
- pesoPessoa: peso da pessoa que deseja entrar.
REGRAS:
- A capacidade máxima é de 600 kg.
- Se algum dos pesos for negativo,
  retorne "Peso invalido".
- Se a entrada da pessoa ultrapassar 600 kg,
  retorne "Excesso de peso".
- Se atingir exatamente 600 kg,
  retorne "Capacidade maxima atingida".
- Caso contrário, retorne o peso total após a entrada.
*/

function verificarElevador(pesoAtual, pesoPessoa) {
  if (pesoAtual < 0 || pesoPessoa < 0) {
    return "Peso invalido";
  }
  
  const pesoTotal = pesoAtual + pesoPessoa;

  return pesoTotal < 600 ? pesoTotal 
    : pesoTotal === 600 ? "Capacidade maxima atingida"
    : "Excesso de peso";
}

console.log(verificarElevador(400, 100));       // 500
console.log(verificarElevador(500, 100));       // "Capacidade maxima atingida"
console.log(verificarElevador(550, 80));        // "Excesso de peso"
console.log(verificarElevador(0, 70));          // 70
console.log(verificarElevador(300, -20));       // "Peso invalido"


/* ========================================
   Q4 — COFRE DIGITAL
   ========================================
Um cofre digital utiliza uma senha numérica
para permitir o acesso.
Crie a função verificarAcesso(senha, tentativas).
A função recebe:
- senha: código informado pelo usuário.
- tentativas: quantidade de tentativas já realizadas.
REGRAS:
- A senha correta é 4321.
- Se a senha estiver correta, retorne "Acesso liberado".
- Se a senha estiver incorreta e houver menos
  de 3 tentativas, retorne "Senha incorreta".
- Se a senha estiver incorreta e houver
  3 ou mais tentativas, retorne "Cofre bloqueado".
- Se tentativas for negativa, retorne "Dados invalidos".
ATENÇÃO:
A senha correta libera o acesso mesmo que
o número de tentativas seja igual ou superior a 3.

*/

function verificarAcesso(senha, tentativas) {
  if (tentativas < 0) {
    return "Dados invalidos"; 
  }

  const senhaCorreta = 4321;

  return senha === senhaCorreta ? "Acesso liberado"
    : tentativas < 3 ? "Senha incorreta"
    : "Cofre bloqueado";
}

console.log(verificarAcesso(4321, 1));          // "Acesso liberado"
console.log(verificarAcesso(1234, 1));          // "Senha incorreta"
console.log(verificarAcesso(1234, 3));          // "Cofre bloqueado"
console.log(verificarAcesso(4321, 5));          // "Acesso liberado"
console.log(verificarAcesso(1234, -1));         // "Dados invalidos"