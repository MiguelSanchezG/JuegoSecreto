let numeroSecreto = 0;
let intentos = 1;
let listaNumerosSorteados = [];
let numeroMax = 10;

console.log(numeroSecreto);
function asignarTextoElemento(elemento, texto){
   let elementoHTML = document.querySelector(elemento);
   elementoHTML.innerHTML = texto;
   return;
}

function VerificarIntento(){
   let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
   console.log(intentos);
   if (numeroDeUsuario===numeroSecreto){
      asignarTextoElemento('p',`Acertaste el numero en ${intentos} ${(intentos===1)? 'vez':'veces'}`);
      document.getElementById('reiniciar').removeAttribute('disabled');
   }
   else{
      //El usuario no acerto
      if(numeroDeUsuario>numeroSecreto){
         asignarTextoElemento('p',"el numero secreto es menor");
      }
      else{
         asignarTextoElemento('p',"el numero secreto es mayor");
      }
      intentos++;
      limpiarCaja();
   }

   return;
}

function condicionesIniciales(){
   asignarTextoElemento('h1',"juego del numero secreto!");
   asignarTextoElemento('p',`Indica un numero de 1 a ${numeroMax}`);
   numeroSecreto = generarNumeroSecreto();
   intentos = 1;
}

function limpiarCaja() {
   document.querySelector('#valorUsuario').value = '';
}

function reiniciarJuego() {
   //limpiarcaja
   limpiarCaja();
   //Indicar mensaje de intervalo de numeros
   //generar numero aleatorio
    //inicializar el numero de intentos
   condicionesIniciales();
   //deshabilitar el boton de nuevo juego
   document.querySelector('#reiniciar').setAttribute('disabled','true');
}

function generarNumeroSecreto() {
   let numeroGenerado = Math.floor(Math.random()*numeroMax)+1;
   console.log(numeroGenerado);
   console.log(listaNumerosSorteados);
   //si ya sorteamos todos los numeros
   if(listaNumerosSorteados.length==numeroMax){
      asignarTextoElemento('p','ya se sortearon todos los numeros');
   }else{
      if(listaNumerosSorteados.includes(numeroGenerado)){
         return generarNumeroSecreto();
      }else{
         listaNumerosSorteados.push(numeroGenerado);
         return numeroGenerado;
      }
   }
   
   
}

condicionesIniciales();
