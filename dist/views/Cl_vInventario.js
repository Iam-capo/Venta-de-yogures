export default class Cl_vInventario {
    constructor() {
        // 2. AQUÍ ADENTRO es donde ocurre la magia
        this.inSabor = document.getElementById("inSabor");
        this.inStock = document.getElementById("inStock");
        this.inCosto = document.getElementById("inCosto");
        this.inPrecio = document.getElementById("inPrecio");
        // Importante: ID "btnCrear" debe coincidir con tu HTML
        const boton = document.getElementById("btnCrear");
        if (boton) {
            this.btnAceptar = document.getElementById("btnCrear");
        }
        this.listaProductos = document.getElementById("listaProductos");
    }
    setcontrolador(controlador) {
        this.controlador = controlador;
    }
    leerDatos() {
        return {
            sabor: this.inSabor.value,
            stock: Number(this.inStock.value),
            costo: Number(this.inCosto.value),
            precio: Number(this.inPrecio.value)
        };
    }
    limpiar() {
        this.inSabor.value = "";
        this.inStock.value = "";
        this.inCosto.value = "";
        this.inPrecio.value = "";
    }
    actualizarLista(productos) {
        this.listaProductos.innerHTML = "";
        productos.forEach((p) => {
            const fila = document.createElement("tr");
            fila.innerHTML = `
            <td>${p.id}</td>
            <td>${p.stock}</td>
            <td>Yogurt</td>
            <td>${p.sabor}</td>
            <td>${p.costo.toFixed(2)}</td>
            <td>${p.precio.toFixed(2)}</td>
            <td>
               <button class="btn btn-warning btn-sm btn-editar">Editar</button>
               <button class="btn btn-danger btn-sm btn-eliminar">Eliminar</button>
            </td>
        `;
            // ASIGNAR EVENTOS A LOS BOTONES
            const btnEditar = fila.querySelector('.btn-editar');
            const btnEliminar = fila.querySelector('.btn-eliminar');
            btnEditar.onclick = () => {
                console.log("Editando producto:", p.id);
                // Aquí llamarás a la función de editar del controlador más adelante
                alert(`Editando el yogurt de ${p.sabor}`);
                this.controlador.editarProducto(p);
            };
            btnEliminar.onclick = () => {
                console.log("Eliminando producto:", p.id);
                // Aquí llamarás a la función de eliminar
                if (confirm(`¿Seguro que quieres eliminar el yogurt de ${p.sabor}?`)) {
                    fila.remove(); // Esto lo borra de la pantalla, luego hay que borrarlo del modelo
                }
            };
            this.listaProductos.appendChild(fila);
        });
    }
}
