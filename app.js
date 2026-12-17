
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getDatabase, ref, set, push, onValue } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyB-My2YURdu0L3suQ6MkKqPaAQ01M7zNug",
    authDomain: "despensa-don-vicente.firebaseapp.com",
    databaseURL: "https://despensa-don-vicente-default-rtdb.firebaseio.com",
    projectId: "despensa-don-vicente",
    storageBucket: "despensa-don-vicente.firebasestorage.app",
    messagingSenderId: "670545950812",
    appId: "1:670545950812:web:0b8307a4a88456e09a4e99",
    measurementId: "G-2HR16LHPTR"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const productosRef = ref(db, "productos");

const inputNombre = document.getElementById("nombre");
const inputCategoria = document.getElementById("categoria");
const inputPrecio = document.getElementById("precio");
const inputStock = document.getElementById("stock");
const inputMarca = document.getElementById("marca");

const inputBuscar = document.getElementById("buscar");
const btnAgregar = document.getElementById("agregar");
const btnBuscar = document.getElementById("btnbuscar");
const tablaProductos = document.getElementById("tablaProductos");

let productosActuales = {};

function mostrarProductos(productos) {
    tablaProductos.innerHTML = "";

    for (let clave in productos) {
        const producto = productos[clave];
        const fila = document.createElement("tr");

        const datos = [
            clave,
            producto.nombre || "",
            producto.categoria || "",
            producto.precio || "",
            producto.stock || "",
            producto.marca || ""
        ];

        datos.forEach(dato => {
            const celda = document.createElement("td");
            celda.textContent = dato;
            fila.appendChild(celda);
        });

        tablaProductos.appendChild(fila);
    }
}

onValue(productosRef, (datos) => {
    productosActuales = datos.val() || {};
    buscarProductos();
});

btnAgregar.addEventListener("click", () => {
    const nombre = inputNombre.value.trim();
    const categoria = inputCategoria.value.trim();
    const precio = inputPrecio.value;
    const stock = inputStock.value;
    const marca = inputMarca.value.trim();

    if (!nombre || !categoria || !precio || !stock || !marca) {
        alert("Completá todos los campos");
        return;
    }

    const nuevoProducto = push(productosRef);

    set(nuevoProducto, {
        nombre: nombre,
        categoria: categoria,
        precio: Number(precio),
        stock: Number(stock),
        marca: marca
    })
    .then(() => {
        alert("Producto agregado");

        inputNombre.value = "";
        inputCategoria.value = "";
        inputPrecio.value = "";
        inputStock.value = "";
        inputMarca.value = "";
    })
    .catch((error) => {
        alert("Error al guardar: " + error);
    });
});

function buscarProductos() {
    const busqueda = inputBuscar.value.trim().toLowerCase();
    const filtrados = {};

    for (let clave in productosActuales) {
        const nombre = (productosActuales[clave].nombre || "").toLowerCase();

        if (nombre.includes(busqueda)) {
            filtrados[clave] = productosActuales[clave];
        }
    }

    mostrarProductos(filtrados);
}

btnBuscar.addEventListener("click", buscarProductos);
inputBuscar.addEventListener("input", buscarProductos);
