
// PASO 3.1: Seleccionar los elementos que vamos a usar
const inputTarea = document.getElementById("input-tarea");
const btnAgregar = document.getElementById("btn-agregar");
const listaTareas = document.getElementById("lista-tareas");
const numeroTareas = document.getElementById("numero-tareas");

console.log("Elementos seleccionados:", {
  inputTarea,
  btnAgregar,
  listaTareas,
  numeroTareas,
});

// PASO 5.1: Agregar evento click al botón
btnAgregar.addEventListener('click', agregarTarea);

// PASO 5.2: Agregar evento para presionar Enter
inputTarea.addEventListener('keypress', function(evento) {
    if (evento.key === 'Enter') {
        agregarTarea();
    }
});

// PASO 6.1: Agregar función de eliminar usando delegación de eventos
listaTareas.addEventListener('click', function(evento) {
    // Verificar si el click fue en un botón eliminar
    if (evento.target.classList.contains('btn-eliminar')) {
        // Obtener el elemento padre (el <li>)
        const tareaItem = evento.target.parentElement;
        
        // Eliminar el elemento
        tareaItem.remove();
        
        // Actualizar el contador
        actualizarContador();
    }
   
});
//Event listener para checkbox de tarea completada
listaTareas.addEventListener('change', function(evento) {
    if (evento.target.classList.contains('chkCompletada')) {
        actualizarContador()
    }
});

//Evento para botón editar

listaTareas.addEventListener('click', function(evento) {
    if (evento.target.classList.contains('btnEditar')){

        //Guardar el texto de la tarea actual, dar al usuario el textbox para actualizar tarea y actualizar el botón de editar
        //a botón de guardado
        const itemTarea=evento.target.parentElement;      
        const textoOriginal=(itemTarea.firstChild.textContent)

        const inputEditar=document.createElement('input');
        const btnGuardar=document.createElement('button');

        btnGuardar.textContent='Guardar'
        btnGuardar.className='btnGuardar'

        const btnEditar=itemTarea.querySelector('.btnEditar')
        itemTarea.replaceChild(btnGuardar, btnEditar)

        //Sustituir tarea previa con la actualizada
        inputEditar.type='text';
        inputEditar.value=textoOriginal.trim();
        itemTarea.replaceChild(inputEditar, itemTarea.firstChild)

        //Event listener para el botón guardar
        btnGuardar.addEventListener('click', function() {
            const nuevoTexto = inputEditar.value.trim();
            const nodoTexto = document.createTextNode(nuevoTexto)
            
            itemTarea.replaceChild(nodoTexto, inputEditar)
            itemTarea.replaceChild(btnEditar, btnGuardar)

        });


    }
        
});

// PASO 7.1: Función para actualizar el contador
function actualizarContador() {
    // Contar cuántos checkboxes hay en la lista
    checkboxes=listaTareas.querySelectorAll('input[type="checkbox"]')
    contadorPendientes = 0
    checkboxes.forEach(chk => {
    if (!chk.checked) contadorPendientes++;
    });

    // Actualizar el texto del contador
    numeroTareas.textContent = contadorPendientes;
}
// PASO 8.1: Agregar animación al agregar tarea
function agregarTarea() {
    const textoTarea = inputTarea.value;
    
    if (textoTarea === '') {
        alert('Por favor escribe una tarea');
        return;
    }

    const nuevaTarea = document.createElement('li');

    nuevaTarea.className = 'tarea-item';
    nuevaTarea.textContent = textoTarea;
    
    // Agregar estilo inicial para animación
    nuevaTarea.style.opacity = '0';
    nuevaTarea.style.transform = 'translateX(-20px)';
    
    const btnEliminar = document.createElement('button');
    btnEliminar.className = 'btn-eliminar';
    btnEliminar.textContent = 'Eliminar';
    nuevaTarea.appendChild(btnEliminar);

    const chkCompletada = document.createElement('input');
    chkCompletada.type='checkbox';
    chkCompletada.title='Click para marcar como completada'
    chkCompletada.className='chkCompletada'
    nuevaTarea.appendChild(chkCompletada);

    const btnEditar = document.createElement('button');
    btnEditar.textContent='Editar tarea'
    btnEditar.className='btnEditar'
    nuevaTarea.appendChild(btnEditar);

    listaTareas.appendChild(nuevaTarea);
    
    // Animar la entrada
    setTimeout(function() {
        nuevaTarea.style.transition = 'all 0.3s';
        nuevaTarea.style.opacity = '1';
        nuevaTarea.style.transform = 'translateX(0)';
    }, 10);
    
    inputTarea.value = '';
    actualizarContador();
}