import { readFile, writeFile } from "node:fs/promises";

export async function getData(filePath: string): Promise<any[]> {
    try {
        const data = await readFile(filePath, "utf-8");

        if (data.trim() === "") {
            return [];
        }

        return JSON.parse(data);

    } catch (error) {
        console.error("Error al leer el archivo:", error);
        return [];
    }
}

export async function writeData(filePath: string, content: any[]): Promise<void> {
    try {

        const data = JSON.stringify(content, null, 2);

        await writeFile(filePath, data, "utf-8");

    } catch (error) {
        console.error("Error al escribir el archivo:", error);
    }
}