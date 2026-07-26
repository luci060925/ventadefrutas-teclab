function almacenarCarrito() {
    carritoFrutas.length &&
        localStorage.setItem("carritoFrutas", JSON.stringify(carritoFrutas));
}

function recuperarCarrito() {
    return JSON.parse(localStorage.getItem("carritoFrutas")) || [];
}

const carritoFrutas = recuperarCarrito();

const agregarAlCarrito = (frutaId) => {

    if (frutaId > 0) {

        const producto = productos.find(
            producto => producto.id == frutaId
        );

        if (producto !== undefined) {
            carritoFrutas.push(producto);
            almacenarCarrito();
        }

    }

};