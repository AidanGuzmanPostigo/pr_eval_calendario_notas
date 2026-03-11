"use strict";
const nombreMeses = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
const params = new URLSearchParams(window.location.search);
const mes = Number(params.get("mes"));
const titulo = document.querySelector("#anno");
const formNota = document.querySelector("#formNota");
const tituloNota = document.querySelector("#tituloInput");
const descNota = document.querySelector("#descripcionInput");
const errores = document.querySelector("#errores");
const listaNotas = document.querySelector("#listaNotas");
const guardar = document.querySelector("#save");
const timeError = 1000;
const notas = obtenerNotas();
let notaEditandose = -1;
init();

function init(){
    render();
    titulo.textContent=nombreMeses[mes-1];
    formNota.addEventListener("submit",function(event){
        event.preventDefault();
        if (validarForm()){
            if (notaEditandose === -1){
                const nota = {
                mes: mes,
                titulo: tituloNota.value,
                descripcion: descNota.value
                };
                notas.push(nota);
            } else {
                notas[notaEditandose].titulo = tituloNota.value;
                notas[notaEditandose].descripcion = descNota.value;
                notaEditandose = -1;
                guardar.textContent = "Guardar nota"
            }
            guardarNotas(notas);
            formNota.reset();
            render();
        }
    });
}
function render(){
    limpiarListaNotas();
    for (let i = 0; i< notas.length;i++){
        if (notas[i].mes === mes){
        const nota = document.createElement("div");
        const borrar = document.createElement("button");
        const editar = document.createElement("button");
        nota.innerHTML = `<h2>Título: ${notas[i].titulo}</h2><hr><h3>Descripción: ${notas[i].descripcion}</h3>`;
        borrar.textContent = "Borrar";
        editar.textContent = "Editar";
        nota.classList.add("nota");
        nota.appendChild(borrar);
        nota.appendChild(editar);
        listaNotas.appendChild(nota);
        borrar.addEventListener("click",() =>{
            if (notaEditandose != -1){
                mostrarMensaje("Termina de editar la nota primero.")
            } else {
                listaNotas.removeChild(nota);
                notas.splice(i,1);
                guardarNotas(notas);
            }
        });
        editar.addEventListener("click", () =>{
            tituloNota.value = notas[i].titulo;
            descNota.value = notas[i].descripcion;
            notaEditandose = i;
            guardar.textContent = "Confirmar edición."
        })
        }
    }       
}
function validarForm(){
    if(!validarTitulo() || !validarDescripcion()){
        return false;
    } else {
        return true;
    }
}
function validarTitulo(){
    if (tituloNota.value.trim().length === 0){
        mostrarMensaje("El titulo de la nota no puede estar vacío.");
        return false;
    }
    return true;
}
function validarDescripcion(){
    if (descNota.value.trim().length === 0){
        mostrarMensaje("La descripción de la nota no puede estar vacía.");
        return false;
    }
    return true;
}
function obtenerNotas(){
    return JSON.parse(localStorage.getItem("calendarioNotas")) || [];
}
function guardarNotas(notas){
    localStorage.setItem("calendarioNotas", JSON.stringify(notas));
}
function mostrarMensaje(mensaje){
    errores.innerHTML = `${mensaje}`
    setTimeout(function(){
        limpiarMensaje();
    },timeError);
}
function limpiarMensaje(){
    errores.innerHTML="";
}
function limpiarListaNotas(){
    listaNotas.innerHTML=``;
}