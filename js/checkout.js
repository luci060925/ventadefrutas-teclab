const tbody = document.querySelector("tbody");
const botonComprar = document.querySelector("#btnComprar");

function retornarTablaHTML(producto) {

    return `
        <tr>
            <td>${producto.imagen}</td>
            <td>${producto.nombre}</td>
            <td>$${producto.precio}</td>
            <td><img src="images/icon-fruits-64.png" width="24px"></td>
        </tr>
    `;

}

function cargarTabla() {

    tbody.innerHTML = "";

    if (carritoFrutas.length > 0) {

        carritoFrutas.forEach(producto => {
            tbody.innerHTML += retornarTablaHTML(producto);
        });

    }

}

cargarTabla();

botonComprar.addEventListener("click", () => {

    alert("¡Gracias por realizar tu compra!");

    carritoFrutas.length = 0;

    localStorage.clear();

    tbody.innerHTML = "";

});