import { getData, writeData } from "../persistence/JsonDataBase.js";
import { Usuario } from '../models/Usuario.js';

export class UsuarioService {

    private ruta = "src/data/usuarios.json";

    async getUsuarios(): Promise<Usuario[]> {
        try {
            return await getData(this.ruta);
        } catch (error) {
            console.error("Error al obtener los usuarios:", error);
            return [];
        }
    }

    validarUsuario(usuario: Usuario): void {

        if (usuario.nombre.trim() === "") {
            throw new Error("El nombre es obligatorio.");
        }

        if (usuario.edad <= 0) {
            throw new Error("La edad debe ser mayor que 0.");
        }

        if (usuario.correo.trim() === "") {
            throw new Error("El correo es obligatorio.");
        }

        if (
            !usuario.correo.includes("@") ||
            !usuario.correo.includes(".")
        ) {
            throw new Error("Correo inválido.");
        }
    }

    async addUsuario(usuario: Usuario): Promise<void> {
        try {

            this.validarUsuario(usuario);

            const usuarios = await this.getUsuarios();

            usuario.id =
                usuarios.length > 0
                    ? Math.max(...usuarios.map(u => u.id)) + 1
                    : 1;

            usuarios.push(usuario);

            await writeData(this.ruta, usuarios);

            console.log("Usuario agregado correctamente.");

        } catch (error) {

            if (error instanceof Error) {
                console.error(error.message);
            } else {
                console.error("Ocurrió un error inesperado.");
            }

        }
    }

    async listarUsuarios(): Promise<Usuario[]> {
        try {

            return await this.getUsuarios();

        } catch (error) {
            console.error("Error al listar los usuarios:", error);
            return [];
        }
    }

    async buscarUsuarioPorId(id: number): Promise<Usuario | undefined> {
        try {

            const usuarios = await this.getUsuarios();

            return usuarios.find(usuario => usuario.id === id);

        } catch (error) {
            console.error("Error al buscar el usuario:", error);
            return undefined;
        }
    }

    async actualizarUsuario(id: number, datosActualizados: Usuario): Promise<void> {
        try {

            this.validarUsuario(datosActualizados);

            const usuarios = await this.getUsuarios();

            const indice = usuarios.findIndex(usuario => usuario.id === id);

            if (indice === -1) {
                throw new Error("Usuario no encontrado.");
            }

            datosActualizados.id = id;

            usuarios[indice] = datosActualizados;

            await writeData(this.ruta, usuarios);

            console.log("Usuario actualizado correctamente.");

        } catch (error) {

            if (error instanceof Error) {
                console.error(error.message);
            } else {
                console.error("Ocurrió un error inesperado.");
            }

        }
    }

    async eliminarUsuario(id: number): Promise<void> {
        try {

            const usuarios = await this.getUsuarios();

            const nuevosUsuarios = usuarios.filter(usuario => usuario.id !== id);

            if (usuarios.length === nuevosUsuarios.length) {
                throw new Error("Usuario no encontrado.");
            }

            await writeData(this.ruta, nuevosUsuarios);

            console.log("Usuario eliminado correctamente.");

        } catch (error) {

            if (error instanceof Error) {
                console.error(error.message);
            } else {
                console.error("Ocurrió un error inesperado.");
            }

        }
    }
}