

const formulario = document.getElementById("formulario-producto");

const nombreInput = document.getElementById("nombre-producto");

const imagenInput = document.getElementById("imagen-producto");

const listaProductos = document.getElementById("lista-productos");




formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = nombreInput.value.trim();

    const imagen = imagenInput.value.trim();

    const producto = document.createElement("li");

    const imagenProducto = document.createElement("img");

    const nombreProducto = document.createElement("span");

    const botonEliminar = document.createElement("button");




    imagenProducto.src = imagen;

    imagenProducto.alt = nombre;

    nombreProducto.textContent = nombre;

    botonEliminar.textContent = "Eliminar";


    botonEliminar.addEventListener("click", function() {

        producto.remove();

    });


   

    producto.appendChild(imagenProducto);

    producto.appendChild(nombreProducto);

    producto.appendChild(botonEliminar);

    listaProductos.appendChild(producto);




    formulario.reset();

});
