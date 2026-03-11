"use strict";
const nombreMeses = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
const listaNotas = document.querySelector("#notas");
const mensajeError = document.querySelector("#errores");
const notas = obtenerNotas();
const listar = document.querySelector("#listar");
const limpiar = document.querySelector("#limpiar");
const timeError = 1000;
init();

function init(){
    render();
    listar.addEventListener("click", () =>{
        listarNotas();
    });
    limpiar.addEventListener("click", () =>{
        if (confirm("¿Estás seguro que quieres borrar TODAS las notas?")){
            borrarNotas();
            listaNotas.innerHTML = "";
        }
    });
}
function render(){
    contadoresMeses();
}
function contadoresMeses(){
    let mes,cMes,contador=0;
    for (let i = 1; i<=12;i++){
        contador=0;
        mes = document.querySelector(`#mes${i}`);
        cMes = document.querySelector(`#cMes${i}`);
        mes.classList.add("mesSinNota");
        for (let j = 0; j< notas.length;j++){
            if (notas[j].mes === i){
                contador++;
                mes.classList.remove("mesSinNota");
                mes.classList.add("mesConNota");
            }
        }
        cMes.innerHTML = `${contador}`;
    }
}
function listarNotas(){
    listaNotas.innerHTML = "";
    if (notas.length === 0){
        mostrarMensaje("No hay notas en el calendario");
    }else {
        for (let i = 0; i<notas.length;i++){
        const nota = document.createElement("div");
        nota.classList.add("nota");
        nota.innerHTML = `<h2>Título: ${notas[i].titulo}</h2><hr><h3>Descripción: ${notas[i].descripcion}</h3><h3>Mes: ${nombreMeses[notas[i].mes-1]}</h3>`
        listaNotas.appendChild(nota);
        }
    }
}
function borrarNotas(){
    if (notas.length === 0){
        mostrarMensaje("No hay notas en el calendario");
    }else {
        notas.length = 0;
        guardarNotas(notas);
        render();
    }
}
function obtenerNotas(){
    return JSON.parse(localStorage.getItem("calendarioNotas")) || [];
}
function guardarNotas(notas){
    localStorage.setItem("calendarioNotas", JSON.stringify(notas));
}
function mostrarMensaje(mensaje){
    mensajeError.innerHTML = `${mensaje}`
    setTimeout(function(){
        limpiarMensaje();
    },timeError);
}
function limpiarMensaje(){
    mensajeError.innerHTML="";
}