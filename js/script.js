let x = prompt("Ingresar número: ");
for(let i = 0; i<x; i++){
    console.log(i);
}
j = 0;
while(j<x){
    console.log(j)
    j++;
}
let w = 0;
do{
    console.log(w);
    w++;
}while(w<x);
console.log(Math.sqrt(parseInt(x)));

function cambiar(){
    document.getElementById("texto").classList.add("azul");
}
function obtener(){
    let num = document.getElementById("valor").value;
    alert(num);
}

function ocultar(){
    document.getElementById("texto").style.display="none";
}
function mostrar(){
    document.getElementById("texto").style.display="block";
}