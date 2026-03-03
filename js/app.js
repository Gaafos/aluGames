let jogosAlugados = [];
function alterarStatus(id){
    let gameClicado = document.getElementById(`game-${id}`);
    let imagem = gameClicado.querySelector('.dashboard__item__img');
    let botao = gameClicado.querySelector('.dashboard__item__button');
   
    if(imagem.classList.contains('dashboard__item__img--rented')){
        if(confirmar()){
            imagem.classList.remove('dashboard__item__img--rented');
            botao.classList.remove('dashboard__item__button--return');
            botao.innerHTML = 'Alugar';
            if(jogosAlugados.includes(id)){
                let index = jogosAlugados.indexOf(id);
                jogosAlugados.splice(index, 1);
            }
        }
        
    }else{
        if(confirmar()){
            imagem.classList.add('dashboard__item__img--rented');
            botao.classList.add('dashboard__item__button--return');
            botao.innerHTML = 'Devolver';

            if(!jogosAlugados.includes(id)){
                jogosAlugados.push(id);
            }
        }
        
    }
    
    console.log(jogosAlugados.length);
}

function confirmar(){
    let resposta = confirm("Você deseja continuar?");

if (resposta) {
    return true;
} else {
    return false;
}
}

