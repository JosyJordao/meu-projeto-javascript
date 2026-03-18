// function calcularTroco(valorCompra, valorPago){
//     let valorTroco = valorPago - valorCompra;
//     return valorTroco;
// }

// let troco = calcularTroco(150, 200)
// console.log('O troco é de: ' + troco);


//arrow function

// const somar = (numero1, numero2) => {
//     let soma = numero1 + numero2
//     return soma;
// }

// let resultado = somar(10, 12)
// console.log('A soma dos valores é: ' + resultado)

// //Callback Simples

// function executarAcao(acao){
//     acao(); 
// }

// executarAcao(function(){
//     console.log('Executando ação!')

// });

//Desafio do quiz

function fazerPergunta(pergunta, respostaCorreta){
   let respostaUsuario = "if"
   if (respostaUsuario == respostaCorreta){
    console.log("Resposta correta")
   }else{
    console.log("Resposta errada!");
   }
}

fazerPergunta("Qual a estrutura de condicional", "if")