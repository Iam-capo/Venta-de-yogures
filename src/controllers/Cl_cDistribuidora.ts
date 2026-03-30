//"Hola, necesito una herramienta web sencilla para dejar de usar papel y lápiz en mi negocio de yogures.
//  Quiero poder ver mi inventario de sabores (fresa, durazno, coco) y saber cuántas unidades 
//  de cada sabor tengo en stock. 

//Lo más importante: necesito registrar las ventas diarias y que el sistema me diga automáticamente 
// cuánto dinero gané y cuánto stock me queda. Además, algunos clientes me quedan debiendo, 
// así que me gustaría marcar quién tiene deuda para cobrarles después. ¡Ah! Y que se vea bien en 
// mi teléfono para usarlo mientras está en despacho."
import Cl_mDistribuidora from "../models/Cl_mDistribuidora.js";
import Cl_vDistribuidora  from "../views/Cl_vDistribuidora.js";

export default class Cl_cDistribuidora {
    private modelo: Cl_mDistribuidora;
    private vista: Cl_vDistribuidora;

    constructor(modelo: Cl_mDistribuidora, vista: Cl_vDistribuidora) {
        this.modelo = modelo;
        this.vista = vista;

        this.actualizarPantalla();
    }

    public procesarVenta(idProducto: number): void {
        // Suponemos que procesarInventario espera un objeto Cl_mInventario, no un número
        // Buscar el producto por id
        const producto = this.modelo.obtenerProductos().find((p: any) => p.id === idProducto);
        if (!producto) {
            alert("Producto no encontrado");
            return;
        }
        // Suponemos que procesarInventario retorna void, pero necesitamos saber si hay stock
        // Por lo tanto, primero verificamos el stock antes de procesar la venta
        if (producto.stock > 0) {
            this.modelo.procesarInventario(producto);
            this.actualizarPantalla();
        } else {
            alert("No hay productos en stock");
        }
    } 

    private actualizarPantalla(): void {
        const listaProductos = this.modelo.obtenerProductos();
        this.vista.actualizarLista(listaProductos);

        

    }
}

  