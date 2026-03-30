import Cl_mDistribuidora from "../models/Cl_mDistribuidora.js";
import Cl_vInventario from "../views/Cl_vInventario.js";
import Cl_mInventario from "../models/Cl_mInventario.js";

export default class Cl_cInventario {
    private modelo: Cl_mDistribuidora;
    private vista: Cl_vInventario;
    private idEditando: number | null = null;

    constructor(modelo: any, vista: any) {
        this.modelo = modelo;
        this.vista = vista;

        this.vista.setcontrolador(this);

        // ASIGNACIÓN DEL EVENTO: Esto conecta el clic con la función
        if (this.vista.btnAceptar) {
            this.vista.btnAceptar.onclick = () => this.agregarProducto();
        }
    }

        gestionarGuardado() {
    if (this.idEditando === null) {
        this.agregarProducto(); // Si no hay ID, es un yogurt nuevo
    } else {
        // Aquí iría la lógica para actualizar el existente
        alert("Guardando cambios del ID: " + this.idEditando);
        
        // Al terminar, reseteamos:
        this.idEditando = null;
        this.vista.btnAceptar.innerText = "Agregar";
        this.vista.limpiar();
    }
}
    

    public editarProducto(producto: any) {
    // 1. Llenamos los inputs con la información del yogurt seleccionado
    this.vista.inSabor.value = producto.sabor;
    this.vista.inStock.value = producto.stock.toString();
    this.vista.inCosto.value = producto.costo.toString();
    this.vista.inPrecio.value = producto.precio.toString();

    // 2. Guardamos el ID para saber cuál vamos a actualizar luego
    this.idEditando = producto.id;

    // 3. Cambiamos el texto del botón para que el usuario sepa que está editando
    this.vista.btnAceptar.innerText = "Guardar Cambios";
}

    public agregarProducto() {
        // 1. Leemos los datos de la vista
        const datos = this.vista.leerDatos();

        const nuevoProducto = new Cl_mInventario(
        this.modelo.obtenerProductos().length + 1, 
        "Yogurt",
        datos.sabor,
        datos.stock,
        datos.costo,
        datos.precio
        );

        // 2. Los guardamos en el modelo usando el método público
        this.modelo.agregarNuevoProducto(nuevoProducto);

        this.vista.actualizarLista(this.modelo.obtenerProductos());

        // 3. Limpiamos los campitos del formulario
        this.vista.limpiar();

        

        alert("¡Yogurt agregado con éxito!");}
    }