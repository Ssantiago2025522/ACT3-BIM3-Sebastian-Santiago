import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

import { ProductoService } from "./services/ProductoService.js";
import { UsuarioService } from "./services/UsuarioService.js";
import { PedidoService } from "./services/PedidoService.js";


const rl = createInterface({
    input,
    output
});


const productoService = new ProductoService();
const usuarioService = new UsuarioService();
const pedidoService = new PedidoService();



async function menuProductos() {

    let salir = false;

    while (!salir) {

        console.log(`
--- PRODUCTOS ---
1. Agregar producto
2. Listar productos
3. Buscar producto
4. Actualizar producto
5. Eliminar producto
6. Volver
        `);

        const opcion = await rl.question("Seleccione una opción: ");

        try {

            switch (opcion) {

                case "1":

                    const nombre = await rl.question("Nombre: ");
                    const precio = Number(await rl.question("Precio: "));
                    const stock = Number(await rl.question("Stock: "));
                    await productoService.addProducto({
                        id: 0,
                        nombre,
                        precio,
                        stock
                    });
                    break;

                case "2":
                    console.log(await productoService.listarProductos());
                    break;


                case "3":
                    const idBuscar = Number(await rl.question("ID del producto: "));
                    console.log(
                        await productoService.buscarProductoPorId(idBuscar)
                    );
                    break;

                case "4":
                    const idActualizar = Number(await rl.question("ID del producto: "));
                    const nuevoNombre = await rl.question("Nuevo nombre: ");
                    const nuevoPrecio = Number(await rl.question("Nuevo precio: "));
                    const nuevoStock = Number(await rl.question("Nuevo stock: "));

                    await productoService.actualizarProducto(idActualizar, {
                        id: idActualizar,
                        nombre: nuevoNombre,
                        precio: nuevoPrecio,
                        stock: nuevoStock
                    });
                    break;

                case "5":
                    const idEliminar = Number(await rl.question("ID del producto: "));
                    await productoService.eliminarProducto(idEliminar);
                    break;

                case "6":
                    salir = true;
                    break;

                default:
                    console.log("Opción inválida.");

            }
        } catch (error) {
            console.error(error);
        }
    }
}

async function menuUsuarios() {
    let salir = false;
    while (!salir) {

        console.log(`
--- USUARIOS ---
1. Agregar usuario
2. Listar usuarios
3. Buscar usuario
4. Actualizar usuario
5. Eliminar usuario
6. Volver
        `);

        const opcion = await rl.question("Seleccione una opción: ");
        switch(opcion) {

            case "1":

                const nombre = await rl.question("Nombre: ");
                const edad = Number(await rl.question("Edad: "));
                const correo = await rl.question("Correo: ");
                await usuarioService.addUsuario({
                    id: 0,
                    nombre,
                    edad,
                    correo
                });
                break;

            case "2":
                console.log(await usuarioService.listarUsuarios());
                break;


            case "3":
                const idBuscar = Number(await rl.question("ID usuario: "));

                console.log(
                    await usuarioService.buscarUsuarioPorId(idBuscar)
                );
                break;

            case "4":
                const idActualizar = Number(await rl.question("ID usuario: "));
                const nuevoNombre = await rl.question("Nombre: ");
                const nuevaEdad = Number(await rl.question("Edad: "));
                const nuevoCorreo = await rl.question("Correo: ");

                await usuarioService.actualizarUsuario(idActualizar,{
                    id:idActualizar,
                    nombre:nuevoNombre,
                    edad:nuevaEdad,
                    correo:nuevoCorreo
                });
                break;

            case "5":
                const idEliminar = Number(await rl.question("ID usuario: "));
                await usuarioService.eliminarUsuario(idEliminar);
                break;

            case "6":
                salir = true;
                break;

            default:
                console.log("Opción inválida.");
        }
    }
}

async function menuPedidos() {
    let salir = false;

    while(!salir) {

        console.log(`
--- PEDIDOS ---
1. Agregar pedido
2. Listar pedidos
3. Buscar pedido
4. Actualizar pedido
5. Eliminar pedido
6. Volver
        `);

        const opcion = await rl.question("Seleccione una opción: ");

        switch(opcion) {

            case "1":
                const fecha = await rl.question("Fecha: ");
                const total = Number(await rl.question("Total: "));

                await pedidoService.addPedido({
                    id:0,
                    fecha,
                    total
                });
                break;

            case "2":
                console.log(await pedidoService.listarPedidos());
                break;

            case "3":
                const idBuscar = Number(await rl.question("ID pedido: "));
                console.log(
                    await pedidoService.buscarPedidoPorId(idBuscar)
                );
                break;


            case "4":
                const idActualizar = Number(await rl.question("ID pedido: "));
                const nuevaFecha = await rl.question("Fecha: ");
                const nuevoTotal = Number(await rl.question("Total: "));

                await pedidoService.actualizarPedido(idActualizar,{
                    id:idActualizar,
                    fecha:nuevaFecha,
                    total:nuevoTotal
                });
                break;

            case "5":
                const idEliminar = Number(await rl.question("ID pedido: "));
                await pedidoService.eliminarPedido(idEliminar);
                break;

            case "6":
                salir=true;

                break;

            default:
                console.log("Opción inválida.");
        }

    }

}

async function main() {

    let salir = false;

    while(!salir) {

        console.log(`

===== TIENDA =====
1. Productos
2. Usuarios
3. Pedidos
4. Salir
        `);
        const opcion = await rl.question("Seleccione una opción: ");
        switch(opcion) {
            case "1":
                await menuProductos();
                break;
            case "2":
                await menuUsuarios();
                break;
            case "3":
                await menuPedidos();
                break;
            case "4":
                salir=true;
                break;
            default:
                console.log("Opción inválida.");
        }
    }
    rl.close();
}
main();