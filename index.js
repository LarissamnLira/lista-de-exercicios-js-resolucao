/**** Escreva o código abaixo 👇******/
// Questão 1:
function somar(a, b){
  return a + b;
}

// Questão 2:
function multiplicar(a, b){
  return a * b;
}

//Questão 3:
function subtrair(a, b){
  return a - b;
}

//Questão 4:
function dividir(a, b){
  if (b === 0){
    throw new Error("Erro: divisão por zero");
  }
  else{
    return a / b;
  }
}

//Questão 5:
function calcularMedia (nota1, nota2, nota3, nota4){
  let soma = somar(somar(nota1, nota2), somar(nota3, nota4)); //porque a função somar só aceita 2 parâmetros, mas como são 4 notas...
  return dividir(soma, 4);
}

//Questão 6:
function elevarPotencia (base, expoente){
  return base ** expoente;
  // ou poderia ser return Math.pow(base, expoente);
}

//Questão 7:
function calcularAreaRetangulo (largura, altura){
  return multiplicar(largura, altura);
}

//Questão 8:
function verificarParOuImpar (numero){
  if (numero % 2 === 0){
    return "par";
  }
  else{
    return "ímpar";
  }
}

//Questão 9:
function calcularRaizQuadrada (numero){
  return Math.sqrt(numero);
}

//Questão 10:
function calcularHipotenusa (cateto1, cateto2){
  let somaCatetos = somar(elevarPotencia(cateto1, 2), elevarPotencia(cateto2, 2));
  return calcularRaizQuadrada(somaCatetos);
}

/**** Escreva o código acima ☝️******/

//Não altere as linhas abaixo
module.exports = {
  somar,
  multiplicar,
  subtrair,
  dividir,
  calcularMedia,
  elevarPotencia,
  calcularAreaRetangulo,
  verificarParOuImpar,
  calcularRaizQuadrada,
  calcularHipotenusa,
};
