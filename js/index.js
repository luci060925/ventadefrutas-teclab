const container = document.querySelector(".container");

const productos = [];
const URL = "./js/productos.json";

function retornarCardHTML(producto) {
    return `
        <div class="card">
            <div class="card-image">${producto.imagen}</div>
            <div class="card-name">${producto.nombre}</div>
            <div class="card-price">$ ${producto.precio}</div>

            <div class="card-button">
                <button
                    class="button button-outline button-add"
                    id="${producto.id}"
                    title="Clic para agregar al carrito">
                    +
                </button>
            </div>
        </div>
    `;
}

const activarClickEnBotones = () => {

    const botonesAgregar = document.querySelectorAll(
        ".button.button-outline.button-add"
    );

    for (const boton of botonesAgregar) {

        boton.addEventListener("click", (event) => {

            agregarAlCarrito(event.target.id);

        });

    }

};

function cargarProductos(array) {

    container.innerHTML = "";

    array.forEach((producto) => {
        container.innerHTML += retornarCardHTML(producto);
    });

    activarClickEnBotones();
}

function obtenerProductos() {

    fetch(URL)
        .then(response => response.json())
        .then(data => {

            productos.push(...data);

            cargarProductos(productos);

        })
        .catch(error => console.error("Error al cargar productos:", error));

}

obtenerProductos();