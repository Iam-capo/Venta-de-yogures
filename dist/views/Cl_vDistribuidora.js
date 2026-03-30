export default class Cl_vDistribuidora {
    constructor() {
        this.listaProductos = document.getElementById("listaProductos");
    }
    actualizarLista(listaProductos) {
        this.listaProductos.innerHTML = "";
        listaProductos.forEach((p) => {
            const fila = document.createElement("tr");
            const colorStock = p.stock < 5 ? "table-danger" : "";
            fila.innerHTML = `
        <td>${p.id}</td>
        <td class="text-center ${colorStock}">${p.stock}</td>
        <td>${p.nombre}</td>
        <td>${p.sabor}</td>
        <td>${p.costo.toFixed(2)}</td>
        <td>${p.precio.toFixed(2)}</td>
        <td class="${colorStock}"><strong>${(p.stock).toFixed(2)}</strong></td>
        <td>
        <button class="btn btn-sm btn-success" onclick="procesarVenta(${p.id})">
        Vender
        </button>
        </td>`;
            this.listaProductos.appendChild(fila);
        });
    }
}
