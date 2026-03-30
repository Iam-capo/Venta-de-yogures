//"Hola, necesito una herramienta web sencilla para dejar de usar papel y lápiz en mi negocio de yogures.
//  Quiero poder ver mi inventario de sabores (fresa, durazno, coco) y saber cuántas unidades 
//  de cada sabor tengo en stock. 
export default class Cl_cDistribuidora {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
        this.actualizarPantalla();
    }
    procesarVenta(idProducto) {
        // Suponemos que procesarInventario espera un objeto Cl_mInventario, no un número
        // Buscar el producto por id
        const producto = this.modelo.obtenerProductos().find((p) => p.id === idProducto);
        if (!producto) {
            alert("Producto no encontrado");
            return;
        }
        // Suponemos que procesarInventario retorna void, pero necesitamos saber si hay stock
        // Por lo tanto, primero verificamos el stock antes de procesar la venta
        if (producto.stock > 0) {
            this.modelo.procesarInventario(producto);
            this.actualizarPantalla();
        }
        else {
            alert("No hay productos en stock");
        }
    }
    actualizarPantalla() {
        const listaProductos = this.modelo.obtenerProductos();
        this.vista.actualizarLista(listaProductos);
    }
}
