import { getData, writeData } from "../persistence/JsonDataBase.js";
import { Producto } from "../models/Producto.js";

export class ProductoService {

    private ruta = "src/data/productos.json";

    async getProductos(): Promise<Producto[]> {
        try {
            return await getData(this.ruta);
        } catch (error) {
            console.error("Error al obtener los productos:", error);
            return [];
        }
    }

    validarProducto(producto: Producto): void {

        if (producto.nombre.trim() === "") {
            throw new Error("El nombre del producto es obligatorio.");
        }

        if (producto.precio <= 0) {
            throw new Error("El precio debe ser mayor que 0.");
        }

        if (producto.stock < 0) {
            throw new Error("El stock no puede ser negativo.");
        }
    }

    async addProducto(producto: Producto): Promise<void> {
        try {

            this.validarProducto(producto);

            const productos = await this.getProductos();

            producto.id =
                productos.length > 0
                    ? Math.max(...productos.map(p => p.id)) + 1
                    : 1;

            productos.push(producto);

            await writeData(this.ruta, productos);

            console.log("Producto agregado correctamente.");

        } catch (error) {
            console.error(error);
        }
    }

    async listarProductos(): Promise<Producto[]> {
        try {

            return await this.getProductos();

        } catch (error) {
            console.error("Error al listar los productos:", error);
            return [];
        }
    }

    async buscarProductoPorId(id: number): Promise<Producto | undefined> {
        try {

            const productos = await this.getProductos();

            return productos.find(producto => producto.id === id);

        } catch (error) {
            console.error("Error al buscar el producto:", error);
            return undefined;
        }
    }

    async actualizarProducto(id: number, datosActualizados: Producto): Promise<void> {
        try {

            this.validarProducto(datosActualizados);

            const productos = await this.getProductos();

            const indice = productos.findIndex(producto => producto.id === id);

            if (indice === -1) {
                throw new Error("Producto no encontrado.");
            }

            datosActualizados.id = id;

            productos[indice] = datosActualizados;

            await writeData(this.ruta, productos);

            console.log("Producto actualizado correctamente.");

        } catch (error) {
            console.error(error);
        }
    }

    async eliminarProducto(id: number): Promise<void> {
        try {

            const productos = await this.getProductos();

            const nuevosProductos = productos.filter(producto => producto.id !== id);

            if (productos.length === nuevosProductos.length) {
                throw new Error("Producto no encontrado.");
            }

            await writeData(this.ruta, nuevosProductos);

            console.log("Producto eliminado correctamente.");

        } catch (error) {
            console.error(error);
        }
    }
}