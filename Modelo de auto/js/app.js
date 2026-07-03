let productos = JSON.parse(localStorage.getItem("productos")) || [];

function mostrar(){
let tabla = document.getElementById("tabla");
tabla.innerHTML="";

productos.forEach((p,i)=>{
tabla.innerHTML += `
<tr>
<td>${p.nombre}</td>
<td>$${p.precio}</td>
<td>
<button onclick="editar(${i})">Editar</button>
<button onclick="eliminar(${i})">Eliminar</button>
</td>
</tr>`;
});

localStorage.setItem("productos",JSON.stringify(productos));
}

function agregar(){
let nombre=document.getElementById("nombre").value;
let precio=document.getElementById("precio").value;

if(nombre==""||precio==""){
alert("Complete los campos");
return;
}

productos.push({nombre,precio});

document.getElementById("nombre").value="";
document.getElementById("precio").value="";

mostrar();
}

function eliminar(i){
productos.splice(i,1);
mostrar();
}

function editar(i){
let nuevo=prompt("Nuevo nombre",productos[i].nombre);
if(nuevo){
productos[i].nombre=nuevo;
mostrar();
}
}

mostrar();


server.listen(3000, () => {
    console.log('Servidor iniciado en puerto 3000 (OK) ');
});