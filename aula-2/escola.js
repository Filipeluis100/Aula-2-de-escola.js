function calcularMedia(){
//Cria uma referência aos elementos da página
var inNome = document.getElementById("inNome");
var inNota1 = document.getElementById("inNota1");
var inNota2 = document.getElementById("inNota2");
var outSituacao = document.getElementById("outSituacao");
var outMedia = document.getElementById("outMedia");

//Obtém os conteúdos dos campos de edição da página
var nome = inNome.value;
var nota1 = Number(inNota1.value);
var nota2 = Number(inNota2.value);

//Calculo da média das notas
var media = (nota1 + nota2)/2;

//apresente a média (altera o conteúdo do elemento outMedia)
outMedia.textContent = "Média das notas: " +media.toFixed(1);

//Criar a Condição
if(media >=5){
outSituacao.textContent = "Parabéns! " +nome + "! Você está Aprovado(a)";
outSituacao.style.color ="blue";
}else{
outSituacao.textContent ="Ops" +nome + "infelizmente está reprovado(a)";
outSituacao.style.color = "red";
}
}
//Cria uma referência ao Elemento btResultado (botão)
var btResultado = document.getElementById("btResultado");
//registra um evento associado ao botão,para carregar a função
btResultado.addEventListener("click",calcularMedia);