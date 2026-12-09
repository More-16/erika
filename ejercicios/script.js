const productos = [
    { nombre: "Paracetamol", categoria: "Medicamentos", precio: 2500, receta: false },
    { nombre: "Ibuprofeno", categoria: "Medicamentos", precio: 3000, receta: false },
    { nombre: "Crema hidratante", categoria: "Cuidado personal", precio: 5000, receta: false },
    { nombre: "Shampoo", categoria: "Cuidado personal", precio: 4000, receta: false },
    { nombre: "Protector solar", categoria: "Cuidado personal", precio: 6500, receta: false },
    { nombre: "Leche maternizada", categoria: "Bebés", precio: 9500, receta: true }
];
let carrito = [];
function mostrarProductos(lista) {
    let catalogo = document.getElementById("catalogo");
    catalogo.innerHTML = "";
    for (let i = 0; i < lista.length; i++) {
        let producto = lista[i];
        catalogo.innerHTML += `
            <div class="producto">
                <h3>${producto.nombre}</h3>
                <p>${producto.categoria}</p>
                <p>Precio: $${producto.precio}</p>
                ${producto.receta ? "<p>Requiere receta</p>" : ""}
                <button onclick="agregarCarrito(${productos.indexOf(producto)})">Agregar al carrito</button>
            </div>
        `;
    }
}

function filtrarProductos(categoria) {
    let filtrados = [];

    if (categoria === "Todos") {
        mostrarProductos(productos);
    } else {
        for (let i = 0; i < productos.length; i++) {
            if (productos[i].categoria === categoria) {
                filtrados.push(productos[i]);
            }
        }

        mostrarProductos(filtrados);
    }s
}

function agregarCarrito(indice) {
    carrito.push(productos[indice]);
    actualizarCarrito();
}

function actualizarCarrito() {
    let lista = document.getElementById("listaCarrito");
    let total = 0;

    lista.innerHTML = "";

    for (let i = 0; i < carrito.length; i++) {
        lista.innerHTML += `<li>${carrito[i].nombre} - $${carrito[i].precio}</li>`;
        total += carrito[i].precio;
    }

    document.getElementById("cantidad").textContent = carrito.length;
    document.getElementById("total").textContent = total;
}
mostrarProductos(productos);
