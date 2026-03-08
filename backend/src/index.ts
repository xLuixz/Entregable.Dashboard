//Index.ts
//1. Configura el servidor
//2. Define las rutas
//3. Conecta las peticiones con los procedimientos almacenados
//4. Da la metrica y datos para los graficos 


//Importaciones
import express from 'express';
import cors from 'cors';
import { ProductoRepository } from './Repositorio/ProductoRepositorio.js';

//Configuracion inicial
const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;
const productoRepo = new ProductoRepository();

//Rutas de lectura

//Listar productos
app.get('/productos', async (req, res) => {
  try {
    
    const productos = await productoRepo.getAll();
    res.json(productos);
  } catch (error) {
    console.error("Error al obtener productos:", error);
    res.status(500).json({ error: "Error en el servidor!!!" });
  }
});

//Obtener el total de registros
app.get('/conteo-general', async (req, res) => {
    try {
        const total = await productoRepo.getTotal();
        res.json({ total }); 
    } catch (error) {
        res.status(500).json({ error: "Error en el servidor!!!" });
    }
})

//Insertar productos
app.post('/productos', async (req, res) => {
  try {
    //req.body contiene los datos del producto
    await productoRepo.create(req.body);
    res.status(201).json({ message: "Producto registrado!!!" });
  } catch (error) {
    console.error("Error al insertar:", error);
    res.status(500).json({ error: "Error al registrar el producto!!!" });
  }
});

//Eliminar
app.delete('/productos/:id', async (req, res) => {
    try {
        const { id } = req.params; // extrae el id de la URL
        await productoRepo.delete(Number(id));
        res.json({ message: "Producto eliminado correctamente!!!" });
    } catch (error) {
        res.status(500).json({ error: "No se pudo eliminar el producto!!!" });
    }
});

//Actualizar
app.put('/productos/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await productoRepo.update(Number(id), req.body);
        res.json({ message: "Producto actualizado con éxito!!!" });
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar!!!" });
    }
});

//Obtener el ultimo registro
app.get('/ultimo-producto', async (req, res) => {
    try {
        const ultimo = await productoRepo.getUltimoRegistro();
        res.json(ultimo);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener el último producto!!!" });
    }
});

//Estadisticas
app.get('/estadisticas', async (req, res) => {
    try {
        const stats = await productoRepo.getEstadisticas();
        res.json(stats);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener estadisticas!!!" });
    }
});

//Datos para los graficos
app.get('/datos-graficos', async (req, res) => {
    try {
        const datos = await productoRepo.getDatosGraficos();
        res.json(datos);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener datos para graficos!!!" });
    }
});

//Servidor en linea
app.listen(PORT, () => {
  console.log(`Servidor en linea corriendo en http://localhost:${PORT}`);
});