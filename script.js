let nombre=document.getElementById("nombre")
let edad=document.getElementById("edad")
let curso=document.getElementById("curso")
let boton=document.getElementById("boton")
let registro=document.getElementById("registro")
let arreglo=[];
let maestro=document.getElementById("maestro")

boton.addEventListener("click", alumnos)
function alumnos (){
 let objeto={ 
    nombre:nombre.value,
    edad:Number(edad.value),
    curso:curso.value,
    maestro:maestro.value
  }


arreglo.push(objeto)
registro.innerHTML=registro.innerHTML +
`<div>

<p><li>${objeto.nombre}</li></p>
<p> ${objeto.edad} </p>
<p> ${objeto.curso} </p>
<p> ${objeto.maestro} </p>
<hr>



</div>`
console.log(arreglo)
}