import Cl_mDistribuidora from "./models/Cl_mDistribuidora.js";
import Cl_vInventario from "./views/Cl_vInventario.js";
import Cl_cInventario from "./controllers/Cl_cInventario.js";

window.onload = () => {
    const modelo = new Cl_mDistribuidora();
    const vista = new Cl_vInventario();
    const controlador = new Cl_cInventario(modelo, vista);
};
