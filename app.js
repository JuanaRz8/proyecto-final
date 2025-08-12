// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
//variables siempre arriba
const inputAmigo = document.getElementById("amigo");
const listaAmigos =[];
const ulListaAmigos=document.getElementById("listaAmigos");
const ulResultado=document.getElementById("resultado")
//console.log(ulListaAmigos)


//FUNCIONES:
function agregarAmigo() {
    if (inputAmigo.value=="") {
        alert("Ingresa un nombre,no puede quedar el espacio vacio")
    }
    //console.log("Hi");
    listaAmigos.push(inputAmigo.value);
    //console.log(listaAmigos);
    //ulListaAmigos.innerHTML= ulListaAmigos.innerHTML + inputAmigo.value;
    ulListaAmigos.innerHTML+= `<li>${inputAmigo.value}</li>`;

};

function sortearAmigo(){
    //console.log("JUANA")
    const random = Math.floor((Math.random()* listaAmigos.length));
    //console.log(random)
    const amigoSecreto=listaAmigos[random];
    ulResultado.innerHTML=  `<li>El amigo secreto es : ${amigoSecreto}</li>`;

};




