export default class Cl_vInventario {
    // 1. Aquí solo declaramos las variables
    public inSabor: HTMLInputElement;
    public inStock: HTMLInputElement;
    public inCosto: HTMLInputElement;
    public inPrecio: HTMLInputElement;
    public btnAceptar !: HTMLButtonElement;
    private listaProductos: HTMLTableSectionElement;
    private controlador: any;

    constructor() {
        // 2. AQUÍ ADENTRO es donde ocurre la magia
        this.inSabor = document.getElementById("inSabor") as HTMLInputElement;
        this.inStock = document.getElementById("inStock") as HTMLInputElement;
        this.inCosto = document.getElementById("inCosto") as HTMLInputElement;
        this.inPrecio = document.getElementById("inPrecio") as HTMLInputElement;
        // Importante: ID "btnCrear" debe coincidir con tu HTML
       const boton = document.getElementById("btnCrear") as HTMLButtonElement;
       if (boton) {
        this.btnAceptar = document.getElementById("btnCrear") as HTMLButtonElement;}
        this.listaProductos = document.getElementById("listaProductos") as HTMLTableSectionElement;
    }

    setcontrolador(controlador: any) {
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

public actualizarLista(productos: any[]): void {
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
        const btnEditar = fila.querySelector('.btn-editar') as HTMLButtonElement;
        const btnEliminar = fila.querySelector('.btn-eliminar') as HTMLButtonElement;

        btnEditar.onclick = () => {
            console.log("Editando producto:", p.id);
            // Aquí llamarás a la función de editar del controlador más adelante
            alert(`Editando el yogurt de ${p.sabor}`);
            this.controlador.editarProducto(p);
        };

        btnEliminar.onclick = () => {
            console.log("Eliminando producto:", p.id);
            // Aquí llamarás a la función de eliminar
            if(confirm(`¿Seguro que quieres eliminar el yogurt de ${p.sabor}?`)) {
                fila.remove(); // Esto lo borra de la pantalla, luego hay que borrarlo del modelo
            }
        };

        this.listaProductos.appendChild(fila);
    });
}
}