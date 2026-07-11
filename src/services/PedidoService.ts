import { getData, writeData } from "../persistence/JsonDataBase.js";
import { Pedido } from "../models/Pedido.js";

export class PedidoService {

    private ruta = "src/data/pedidos.json";

    async getPedidos(): Promise<Pedido[]> {
        try {
            return await getData(this.ruta);
        } catch (error) {
            console.error("Error al obtener los pedidos:", error);
            return [];
        }
    }

    validarPedido(pedido: Pedido): void {

        if (pedido.fecha.trim() === "") {
            throw new Error("La fecha es obligatoria.");
        }

        if (pedido.total <= 0) {
            throw new Error("El total debe ser mayor que 0.");
        }

    }

    async addPedido(pedido: Pedido): Promise<void> {
        try {

            this.validarPedido(pedido);

            const pedidos = await this.getPedidos();

            pedido.id =
                pedidos.length > 0
                    ? Math.max(...pedidos.map(p => p.id)) + 1
                    : 1;

            pedidos.push(pedido);

            await writeData(this.ruta, pedidos);

            console.log("Pedido agregado correctamente.");

        } catch (error) {

            if (error instanceof Error) {
                console.error(error.message);
            } else {
                console.error("Ocurrió un error inesperado.");
            }

        }
    }

    async listarPedidos(): Promise<Pedido[]> {
        try {

            return await this.getPedidos();

        } catch (error) {
            console.error("Error al listar los pedidos:", error);
            return [];
        }
    }

    async buscarPedidoPorId(id: number): Promise<Pedido | undefined> {
        try {

            const pedidos = await this.getPedidos();

            return pedidos.find(pedido => pedido.id === id);

        } catch (error) {
            console.error("Error al buscar el pedido:", error);
            return undefined;
        }
    }

    async actualizarPedido(id: number, datosActualizados: Pedido): Promise<void> {
        try {

            this.validarPedido(datosActualizados);

            const pedidos = await this.getPedidos();

            const indice = pedidos.findIndex(pedido => pedido.id === id);

            if (indice === -1) {
                throw new Error("Pedido no encontrado.");
            }

            datosActualizados.id = id;

            pedidos[indice] = datosActualizados;

            await writeData(this.ruta, pedidos);

            console.log("Pedido actualizado correctamente.");

        } catch (error) {

            if (error instanceof Error) {
                console.error(error.message);
            } else {
                console.error("Ocurrió un error inesperado.");
            }

        }
    }

    async eliminarPedido(id: number): Promise<void> {
        try {

            const pedidos = await this.getPedidos();

            const nuevosPedidos = pedidos.filter(pedido => pedido.id !== id);

            if (pedidos.length === nuevosPedidos.length) {
                throw new Error("Pedido no encontrado.");
            }

            await writeData(this.ruta, nuevosPedidos);

            console.log("Pedido eliminado correctamente.");

        } catch (error) {

            if (error instanceof Error) {
                console.error(error.message);
            } else {
                console.error("Ocurrió un error inesperado.");
            }

        }
    }
}