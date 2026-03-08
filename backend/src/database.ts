//Conexion
import { createPool, Pool } from 'mysql2/promise';

//Administrar una única conexión a MySQL
class Database {
  //Guardamos la instancia de la conexión
  private static instance: Pool; 
  //El constructor es 'private' para que nadie pueda crear mas conexiones
  private constructor() {}

  //Singleton
  public static getInstance(): Pool {
    if (!Database.instance) {
      Database.instance = createPool({
        host: 'localhost',
        user: 'root',
        password: '', 
        database: 'crudproductos',
        waitForConnections: true,
        connectionLimit: 10,
      });
      console.log("Conexion correcta!!!");
    }
    //Retornamos la conexión única
    return Database.instance;
  }
}
//Exportamos la clase para usarla en los Repositorios
export default Database;