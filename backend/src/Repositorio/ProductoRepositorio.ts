//Repositorio, la unica que habla con la base de datos, invocamos a los procedimientos
import Database from '../database.js';

//Se encarga de la lógica de datos
export class ProductoRepository {
    //Conexion unica
    private pool: any = Database.getInstance();

    //INSERTAR
    async create(p: any): Promise<any> {
        //Valida stock
        const stockNum = Number(p.stock);
        const estadoActual = p.estado ? p.estado.toLowerCase() : "";
        
        if (stockNum === 0) {
            p.estado = "agotado";
        } 
        else if (stockNum > 0 && estadoActual === "agotado") {
            p.estado = "disponible";
        }
        //Llama al procedimiento
        const query = "CALL sp_insertar(?, ?, ?, ?, ?)";
        const values = [p.nombre, p.categoria, p.precio, p.stock, p.estado];
        //Envia 
        try {
            const [result] = await this.pool.query(query, values);
            return result;
        } catch (error) {
            console.error("Error en sp_insertar:", error);
            throw error;
        }
    }

    //MOSTRAR
    async getAll(): Promise<any[]> {
        try {
            //Llama al procedimiento
            const [results] = await this.pool.query("CALL sp_mostrar()");
            return results[0];
        } catch (error) {
            console.error("Error en sp_mostrar:", error);
            throw error;
        }
    }

    //ELIMINAR
    async delete(id: number): Promise<any> {
        try {
            //Ejecuta el procedimiento
            const [result] = await this.pool.query("CALL sp_eliminar(?)", [id]);
            return result;
        } catch (error) {
            console.error("Error en sp_eliminar:", error);
            throw error;
        }
    }

    //EDITAR
    async update(id: number, p: any): Promise<any> {
        //Valida el stock
        const stockNum = Number(p.stock);
        const estadoActual = p.estado ? p.estado.toLowerCase() : "";

        if (stockNum === 0) {
            p.estado = "agotado";
        } 
        else if (stockNum > 0 && estadoActual === "agotado") {
            p.estado = "disponible";
        }

        // Si el estado viene vacio, le damos uno por defecto
        if (!p.estado) p.estado = stockNum > 0 ? "disponible" : "agotado";
        //Llama al procedimiento
        const query = "CALL sp_editar(?, ?, ?, ?, ?, ?)";
        const values = [id, p.nombre, p.categoria, p.precio, p.stock, p.estado];
        
        try {
            const [result] = await this.pool.query(query, values);
            return result;
        } catch (error) {
            console.error("Error en sp_editar:", error);
            throw error;
        }
    }

    //CONTADOR
    async getTotal(): Promise<number> {
        try {
            //Llama al procedimiento
            const [results]: any = await this.pool.query("CALL sp_totalgeneral()");
            //Retorna solo el primer objeto del arreglo recibido
            return results[0][0].total_productos; 
        } catch (error) {
            throw error;
        }
    }

    //ULTIMO REGISTRO
    async getUltimoRegistro(): Promise<any> {
        try {
            //Llama al procedimiento
            const [results]: any = await this.pool.query("CALL sp_ultimoregistro()");
            return results[0][0]; 
        } catch (error) {
            console.error("Error en sp_ultimoregistro:", error);
            throw error;
        }
    }

    //ESTADISTICAS
    async getEstadisticas(): Promise<any> {
        try {
            //Llama al procedimiento
            const [results]: any = await this.pool.query("CALL sp_estadisticas()");
            return results[0][0]; 
        } catch (error) {
            console.error("Error al ejecutar sp_estadisticas:", error);
            throw error;
        }
    }

    //DATOS
    async getDatosGraficos(): Promise<any> {
        try {
            //Llama al procedimiento
            const [results]: any = await this.pool.query("CALL sp_datos_graficos()");
            // El SP devuelve los resultados en la primera posición del array
            return results[0]; 
        } catch (error) {
            console.error("Error al ejecutar sp_datos_graficos:", error);
            throw error;
        }
    }
}