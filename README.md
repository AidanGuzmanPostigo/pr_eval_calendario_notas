# Gestor de Notas en un calendario

## Funcionamiento

El proyecto consiste en realizar con html, css y javascript una página web que se capaz de gestionar una lista de notas global dividida entre cada uno de los meses del año.

La página web tiene las siguientes funcionalidades:

- Tener una lista de notas global que se filtra para mostrarse cada mes solo las notas de ese mes concreto.

- Poder editar y borrar las notas desde el mes en el que fueron creadas.

- Eliminar todas las notas desde el index.

- Cambio de diseño entre los meses que tienen notas y los que no.

- Contador dinámico de notas por meses.

## Detalles internos

En ambas páginas se carga el valor almacenado en localStorage y, en caso de estar vacío se inicia como array vacío.

Función init del index.html, se ejecuta al cargar la página, llama a render y este a su vez llama a una función que calcula y muestra los contadores de todos los meses.

```javaScript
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
```

Aparte de calcular los contadores esta función se encarga también de aplicar el estilo del mes dependiendo si tienen alguna nota o no.

```javaScript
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
```

Los dos botones del index son sencillos ya que solo se encargan de comprobar si está vacía y en ese caso mostrar un error o, de mostrar o eliminar la lista.

```javaScript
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
```

Respecto a cada uno de los meses, al cargar la página llama a una función init que se encarga de llamar a render y de añadir los listeners correspondientes.

Cuando se envía el formulario se vacía que ambos campos no están vacíos y que también se comprueba si lo que se ha mandado es de una nota que se está editando o no, en caso de que no lo sea se almacena como una nota nueva, la guarda en localStorage y llama a render.

```javaScript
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
```

El render se encarga de crear la estructura necesaria para todas las notas de ese mes, mostrando campos de esta y añadiendo botones para eliminar y editar. 

```javaScript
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
```
A la hora de editar lo que se hace internamente es, cargar el formulario con los datos de la nota pulsada y almacenar su posición en el array de notas, una vez de edita se sobreescribe en esa posición y el indice de editado vuelve a -1, para que la página sepa que no está editandose ninguna nota.
```javaScript
editar.addEventListener("click", () =>{
    tituloNota.value = notas[i].titulo;
    descNota.value = notas[i].descripcion;
    notaEditandose = i;
    guardar.textContent = "Confirmar edición."
})
```

A la hora de borrar una nota, antes de hacerlo compruebará que no está ninguna en proceso de edición, esto es para evitar errores.

```javaScript
if (notaEditandose != -1){
    mostrarMensaje("Termina de editar la nota primero.")
}
```
## Ejemplos de uso

El uso es muy simple, la primera vez que entras a la página no podrás utilizar el botón Lista de Notas ni el botón Limpiar calendario, ya que no hay notas.

Lo primero será elegir y hacer click sobre uno de los 12 meses, como no hay notas, todos se mostrarán "apagados" y con un contador a 0.

![Imagen1](assets/1.png)

Una vez estemos en un mes rellenamos el titulo y la descripción de la nota y luego pulsamos el botón para guardarla.

![Imagen2](assets/2.png)

Ahora podemos editarla de ser necesario, para ello pulsamos sobre editar nota y cuando cambiemos los campos pulsamos sobre el botón para confirmar la edición.

![Imagen3](assets/3.png)

![Imagen4](assets/4.png)

Aquí se puede ver que la nota se ha editado correctamente:

![Imagen5](assets/5.png)

Tras ser creadas, las notas pueden ser borradas también, para ello simplemente hay que pulsar el botón para borrarlas.

![Imagen6](assets/6.png)

![Imagen7](assets/7.png)

Cuando volvamos al index podemos ver que los contadores se actualizarán automáticamente y ahora si podemos hacer uso de ambas funciones, al pulsar mostrar notas se podrá ver toda la lista, como en la imagen.

![Imagen8](assets/8.png)

Si pulsamos sobre limpiar el calendario se nos pedirá confirmar que efectivamente, queremos borrar todas las notas, al hacerlo volveremos al estado inicial del programa.

![Imagen9](assets/9.png)

![Imagen10](assets/10.png)