const carrito = document.getElementById('carrito');
const elementos1 = document.getElementById('lista-1');
const lista = document.querySelector('#lista-carrito tbody');
const vaciarCarritoBtn = document.getElementById('vaciar-carrito');


cargarEventlisteners();

function cargarEventlisteners(){

    elementos1.addEventListener('click', comprarElemento);
    carrito.addEventListener('click',eliminarElemento);
    vaciarCarritoBtn.addEventListener('click',vaciarCarrito);

}


function comprarElemento (e){
     
    e.preventDefault();
    if(e.target.classLis.contains('agregar-carrito')){
       const elemento =  e.target.parentElement.parentElement;
       LeerDatosElementos(elemento);


    }
}

function LeerDatosElementos(elemento){
   const infoElemento = {
     

   }
}