const question = document.querySelectorAll(".faqList h3");
const answer = document.querySelectorAll(".faqList div");

let jaClicou;
let valorClicado;


function removerCorToggle(){
  question.forEach(
    function(item){
      item.classList.remove("h3Active")

    })
}


question.forEach(function (pergunta, indice) {
  pergunta.addEventListener("click", function (){
    removerCorToggle()
    pergunta.classList.add("h3Active")

    answer.forEach(function(resposta){
      resposta.classList.remove("active")
      answer[indice].classList.add("active")

    })

    valorClicado = indice;

    if(valorClicado === jaClicou){
      answer[indice].classList.remove("active")
      removerCorToggle()
      jaClicou = null;
      valorClicado = null;
    }else{
      jaClicou = valorClicado
    }
  });
});





