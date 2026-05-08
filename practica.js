let input1=document.getElementById("nombre")
let input2=document.getElementById("encargado")
let input3=document.getElementById("raza")
let input4=document.getElementById("edad")
let boton1=document.getElementById("boton")
let listas=document.getElementById("lista")
let arreglo=[];

boton1.addEventListener("click", accion)
function accion ( ){ 
let objeto={
    Nombre:nombre.value,
    Encargado:encargado.value,
    Raza:raza.value,
    Edad:edad.value
}
arreglo.push(objeto)
console.log(arreglo)
listas.innerHTML=listas.innerHTML +
`<div> 
<p>${objeto.Nombre}</p>
<p>${objeto.Encargado}</p>
<p>${objeto.Raza}</p>
<p>${objeto.Edad}</p>
<hr>






</div>`





}