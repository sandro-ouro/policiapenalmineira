const paragrafo = document.querySelector(".paragrafo");
const youtube = document.querySelector(".you");
const btns = document.querySelectorAll(".btn");
var contador = 0;

const perguntas = [
{questionamento:`
(Banca: VUNESP) <br>  <br>

Leia o texto para responder à questão: <br> <br>

&nbsp; &nbsp;    O medo de cobras é algo inato em nós. A mera ideia destes seres rastejantes costuma provocar arrepios, mesmo em países onde raramente topamos com eles. O instinto é tão forte que mesmo bebês com poucos meses de vida apresentam sinais de estresse ao se depararem com uma serpente. Esse medo não é gratuito: todos os anos, picadas de cobra são responsáveis por entre 81 mil e 138 mil mortes e entre 300 mil e 400 mil sequelas permanentes.  <br>
 &nbsp; &nbsp;   Atualmente, picadas de cobras venenosas só podem ser tratadas com antídotos específicos, os chamados soros antiofídicos. Entretanto, a maioria deles só é eficaz contra uma ou algumas espécies da mesma família. Além disso, os afetados – e, consequentemente, também a equipe médica encarregada de tratar o ferimento – muitas vezes não sabem qual cobra está por trás da picada. No mundo todo, afinal, existem cerca de 600 espécies distintas de cobras peçonhentas.<br>
 &nbsp; &nbsp;   Um antídoto eficaz contra o veneno de diversas cobras diferentes, portanto, poderia simplificar muito o tratamento. E aqui reside a importância de um novo estudo de pesquisadores americanos que afirmam ter encontrado a base para um soro antiofídico de amplo espectro.<br>
  &nbsp; &nbsp;  Para o estudo, os pesquisadores usaram o sangue de um doador um tanto quanto peculiar: Timothy Friede, um colecionador de cobras que aceitou se expor ao veneno de várias cobras 856 vezes ao longo de 18 anos e sobreviveu. Ao total, Friede foi submetido a mais de 200 picadas de cobras e outras centenas de injeções de veneno – tudo deliberadamente. <br>
  &nbsp; &nbsp;  Dezoito anos e centenas de picadas depois, os pesquisadores identificaram dois anticorpos amplamente neutralizantes no sangue de Friede: o LNX-D09 e o SNX-B03. O antídoto resultante se mostrou eficaz em experimentos com camundongos contra o veneno de 19 das cobras mais venenosas do mundo. <br>  <br>


(Alexander Freund. Disponível em: https://www.dw.com/pt-br/ cientistas-podem-estar-mais-perto-de-criar-ant%C3%ADdoto-universalpara-picadas-de-cobra/a-72435849. Acesso em 06.05.2025. Adaptado) <br>  <br>
Ao utilizar o sangue de Timothy Friede, os pesquisadores do estudo citado no texto tinham como intenção

`,
 link:" ",
 opcoes:[
{textobtn:` <span class="sp">(A)</span>
coletar o veneno da maior quantidade possível de cobras.

 `,resposta:""},
{textobtn:` <span class="sp">(B)</span>
testar os efeitos dos soros antiofídicos existentes.

`,resposta:""},
{textobtn:` <span class="sp">(C)</span>
descobrir como ele reagiria a novas picadas de cobras.

`,resposta:" "},
{textobtn:` <span class="sp">(D)</span>
detectar quais cobras o haviam picado no passado.

`,resposta:""},
{textobtn:` <span class="sp">(E)</span>
identificar anticorpos contra vários venenos de cobras.

`,resposta:"v"},
 ]   
},

{questionamento:`
( Banca: VUNESP  ) <br> <br>
Leia a tirinha a seguir:  <br>
<img src="mafalldada.png" alt="#" class="q">
<br>
(Quino. Toda Mafalda. São Paulo: Martins Fontes, 2008)  
<br> <br>
Assinale a alternativa que melhor explica o sentido da tira.


`,
 link:" ",
 opcoes:[
{textobtn:` <span class="sp">(A)</span>
Mafalda admira a paciência com que Miguelito espera que as coisas aconteçam na sua vida. 

 `,resposta:""},
{textobtn:` <span class="sp">(B)</span>
Miguelito acredita que a vida deveria atender a todos os seus mínimos desejos, sem exceção.

`,resposta:""},
{textobtn:` <span class="sp">(C)</span>
Mafalda se pergunta se o mundo está repleto de pessoas que esperam que a vida lhes dê alguma coisa.

`,resposta:"v"},
{textobtn:` <span class="sp">(D)</span>
Mafalda gostaria de ser como Miguelito e se manter otimista pensando que a vida lhe trará muitas coisas boas.

`,resposta:""},
{textobtn:` <span class="sp">(E)</span>
Miguelito espera sentado que as coisas aconteçam, pois sabe que é assim que agem também as outras pessoas.

`,resposta:""},
 ]   
},


{questionamento:`
(Banca: VUNESP) <br> <br>

Leia a tira para responder à questão: <br> <br>
<img src="calvincartaz.png" alt="#" class="q">
<br>
(Bill Watterson. Calvin e Haroldo. Disponível em: https://www.instagram.com/p/CryXA07rM_g/. Acesso em 04/05/2025)
<br> <br> 

A partir dos elementos verbais e não verbais presentes no 3º quadro, é correto concluir que o garoto Calvin 


`,
 link:" ",
 opcoes:[
{textobtn:` <span class="sp">(A)</span>
não compreende por que sua colega tem nojo de molho de tomate.

 `,resposta:""},
{textobtn:` <span class="sp">(B)</span>
percebe que sua colega não entendeu o sentido da frase do cartaz.

`,resposta:""},
{textobtn:` <span class="sp">(C)</span>
considera positivo o fato de seu cartaz ter sido considerado nojento.

`,resposta:"v"},
{textobtn:` <span class="sp">(D)</span>
é admirado por sua colega pela sua criatividade em fazer um cartaz nojento.

`,resposta:""},
{textobtn:` <span class="sp">(E)</span>
se irrita com a colega por não ter seu cartaz valorizado como gostaria.

`,resposta:""},
 ]   
},



{questionamento:`
(Banca: VUNESP) <br> <br>
Leia a tira a seguir para responder à questão. <br>
<img src="calvintv.png" alt="#" class="q"> <br>
(Bill Watterson, Calvin e Haroldo. Disponível em: https://www.instagram.com/p/DAPD9Arv2MX/) <br> <br>

Com base nos elementos verbais e não verbais da tira, assinale a alternativa que explica corretamente seu efeito de humor.  


`,
 link:" ",
 opcoes:[
{textobtn:` <span class="sp">(A)</span>
O garoto finge irritar-se com a programação da televisão ao ver o pai passar, com o objetivo de impressioná-lo.

 `,resposta:""},
{textobtn:` <span class="sp">(B)</span>
O pai faz um comentário sarcástico com a intenção de mostrar ao filho que este não tem maturidade para compreender conteúdos mais sérios.

`,resposta:""},
{textobtn:` <span class="sp">(C)</span>
O garoto desiste de sua queixa sobre a programação da TV ao receber uma sugestão que implicaria uma mudança de atitude de sua parte.

`,resposta:"v"},
{textobtn:` <span class="sp">(D)</span>
O pai considera que ver televisão deveria ser uma atividade prazerosa e, por esse motivo, perde a paciência ao ver o filho irritado.

`,resposta:""},
{textobtn:` <span class="sp">(E)</span>
A televisão transmite uma programação tão séria e de bom gosto quanto os livros, mas isso não é reconhecido pelo garoto.

`,resposta:""},
 ]   
},




/*    */







];
/*
const paragrafo 
const youtube 
const btns
*/
    paragrafo.innerHTML=perguntas[0].questionamento; 
    youtube.href=perguntas[0].link; 
    
    var index = 0; 
    btns.forEach((item)=>{
        item.innerHTML=perguntas[0].opcoes[index].textobtn;
        item.dataset.respostadata=perguntas[0].opcoes[index].resposta;
        item.addEventListener('click',btnclicado);
        index++;
    });
  

function proxima(){
    if(contador < perguntas.length -1){
        contador++;
          reset();
    paragrafo.innerHTML=perguntas[contador].questionamento; 
    youtube.href=perguntas[contador].link; 
    
    var index = 0; 
    btns.forEach((item)=>{
        item.innerHTML=perguntas[contador].opcoes[index].textobtn;
        item.dataset.respostadata=perguntas[contador].opcoes[index].resposta;
        item.addEventListener('click',btnclicado);
        index++;
    });

    }
  
   


}


function volta(){
    if(contador > 0){
        contador--;
     reset();
    paragrafo.innerHTML=perguntas[contador].questionamento; 
    youtube.href=perguntas[contador].link; 
    
    var index = 0; 
    btns.forEach((item)=>{
        item.innerHTML=perguntas[contador].opcoes[index].textobtn;
        item.dataset.respostadata=perguntas[contador].opcoes[index].resposta;
        item.addEventListener('click',btnclicado);
        index++;
    });   
    }
    
    


}

function reset(){
   paragrafo.innerHTML='';
   youtube.href='';  
   var index = 0;

    btns.forEach((item)=>{
    item.innerHTML='';
    item.dataset.respostadata='';
    item.classList.remove("correto");   
    item.classList.remove("incorreto"); 
    item.disabled = false;
    
    index++;
    console.log(index); 
    console.log(item);
    });
   
}

function btnclicado(e){
var btclicado = event.target;
var idclicado = event.target.id; 
if(btclicado.dataset.respostadata=="v"){
var correto = document.getElementById(idclicado).classList;
    correto.add("correto");
}else{
var correto = document.getElementById(idclicado).classList;
    correto.add("incorreto");
}
btns.forEach((item)=>{
if(item.dataset.respostadata=="v"){
    item.classList.add("correto");
}
item.disabled=true;
});
}

/*
bkp de tudo 
const paragrafo = document.querySelector(".paragrafo");
const youtube = document.querySelector(".you");
const btns = document.querySelectorAll(".btn");
var contador = 0;

const perguntas = [
{questionamento:`Qual é a cilindrada do motor da Himalayan 450?1`,
 link:"https://www.youtube.com/shorts/f7WjW88tC5A",
 opcoes:[
{textobtn:`A) 411 cm³`,resposta:""},
{textobtn:`B) 452 cm³`,resposta:"v"},
{textobtn:`C) 500 cm³`,resposta:""},
{textobtn:`D) 350 cm³`,resposta:""},
 ]   
},
{questionamento:`Qual desses recursos tecnológicos está presente na Himalayan 450?2`,
 link:"",
 opcoes:[
{textobtn:`A) Painel analógico simples sem conectividade`,resposta:""},
{textobtn:`B) Modos de pilotagem e painel TFT com navegação integrada`,resposta:"v"},
{textobtn:`C) Carburador no lugar de injeção eletrônica`,resposta:""},
{textobtn:`D) Suspensão hidráulica a ar`,resposta:""},
 ]   
},
{questionamento:`Qual combinação de rodas a Himalayan 450 utiliza?3`,
 link:"",
 opcoes:[
{textobtn:`A) 19″ dianteira e 17″ traseira`,resposta:""},
{textobtn:`B) 21″ dianteira e 17″ traseira`,resposta:""},
{textobtn:`C) 17″ dianteira e 17″ traseira`,resposta:""},
{textobtn:`D) 21″ dianteira e 19″ traseira`,resposta:"v"},
 ]   
},

];
/*
const paragrafo 
const youtube 
const btns
*/
/*proxima();
  

function proxima(){
    reset();
    paragrafo.innerHTML=perguntas[contador].questionamento; 
    youtube.href=perguntas[contador].link; 
    
    var index = 0; 
    btns.forEach((item)=>{
        item.innerHTML=perguntas[contador].opcoes[index].textobtn;
        item.dataset.respostadata=perguntas[contador].opcoes[index].resposta;
        item.addEventListener('click',btnclicado);
        index++;
    });
    contador++;


}


function volta(){
    reset();
    paragrafo.innerHTML=perguntas[contador].questionamento; 
    youtube.href=perguntas[contador].link; 
    
    var index = 0; 
    btns.forEach((item)=>{
        item.innerHTML=perguntas[contador].opcoes[index].textobtn;
        item.dataset.respostadata=perguntas[contador].opcoes[index].resposta;
        item.addEventListener('click',btnclicado);
        index++;
    });
    contador--;


}

function reset(){
   paragrafo.innerHTML='';
   youtube.href='';  
   var index = 0;

    btns.forEach((item)=>{
    item.innerHTML='';
    item.dataset.respostadata='';
    item.classList.remove("correto");   
    item.classList.remove("incorreto"); 
    item.disabled = false;
    
    index++;
    console.log(index); 
    console.log(item);
    });
   
}

function btnclicado(e){
var btclicado = event.target;
var idclicado = event.target.id; 
if(btclicado.dataset.respostadata=="v"){
var correto = document.getElementById(idclicado).classList;
    correto.add("correto");
}else{
var correto = document.getElementById(idclicado).classList;
    correto.add("incorreto");
}
btns.forEach((item)=>{
if(item.dataset.respostadata=="v"){
    item.classList.add("correto");
}
item.disabled=true;
});
}

*/



