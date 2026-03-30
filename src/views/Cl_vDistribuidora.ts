import Cl_mInventario from  "../models/Cl_mInventario.js";

export default class Cl_vDistribuidora {
    private listaProductos = document.getElementById("listaProductos") as HTMLUListElement;

    constructor() {
        
    }

    public actualizarLista(listaProductos: Cl_mInventario[]): void {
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
        <td class="${colorStock}"><strong>${(p.stock ).toFixed(2)}</strong></td>
        <td>
        <button class="btn btn-sm btn-success" onclick="procesarVenta(${p.id})">
        Vender
        </button>
        </td>`;
        this.listaProductos.appendChild(fila);
    });
        }
    }