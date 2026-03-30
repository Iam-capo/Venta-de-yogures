import Cl_mInventario from "./Cl_mInventario.js";
export default class Cl_mDistribuidora {
    constructor() {
        this.listaInventario = [
            new Cl_mInventario(1, "Yogurt", "Fresa", 10, 0.50, 0.50),
            new Cl_mInventario(2, "Yogurt", "Durazno", 5, 1.50, 2.00)
        ];
    }
    obtenerProductos() {
        return this.listaInventario;
    }
    // Cambia 'producto: Cl_mInventario' por 'producto: any'
    agregarNuevoProducto(producto) {
        this.listaInventario.push(producto);
        console.log("Producto recibido en modelo:", producto);
    }
    procesarInventario(inventario) {
        if (inventario.stock > 0) {
            inventario.stock = inventario.stock - 1;
            return true;
        }
        else {
            return false;
        }
    }
}
