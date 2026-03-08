//Define la estructura de un producto
export interface Producto {
  id?: number;          
  nombre: string;       
  categoria: 'tecnología' | 'periféricos' | 'muebles' | 'accesorios'; 
  precio: number;       
  stock: number;       
  estado: 'disponible' | 'agotado' | 'en oferta';
  fecha_actualizacion?: string; 
}

// Interfaz para los datos que alimentan los graficos 
export interface DatosGrafico {
  name: string;         
  cantidad: number;     
  valorTotal: number;   //Inversión total (precio x stock)
}