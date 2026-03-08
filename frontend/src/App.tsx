//Importaciones
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trash2, Edit3, Monitor, Search, BarChart3 } from "lucide-react";
import GraficosSoftTech from "./GraficosSoftTech";

//Definir
interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
  estado: string;
}
//Definicion de estados
export default function App() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [stats, setStats] = useState({ total: 0, disponible: 0, oferta: 0, agotado: 0 });
  const [datosGraficos, setDatosGraficos] = useState([]);
  const [editId, setEditId] = useState<number | null>(null);
  const [filtroNombre, setFiltroNombre] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("todos");

  //Estado para el formulario
  const [form, setForm] = useState({ 
    nombre: "", categoria: "tecnología", precio: "", stock: "", estado: "disponible" 
  });

  //CARGAR: Trae los productos, los datos para los graficos
  const cargar = async () => {
    try {
      const resP = await fetch("http://localhost:3000/productos");
      setProductos(await resP.json());
      const resS = await fetch("http://localhost:3000/estadisticas");
      setStats(await resS.json());
      const resG = await fetch("http://localhost:3000/datos-graficos");
      setDatosGraficos(await resG.json());
    } catch (error) {
      console.error("Error:", error);
    }
  };
  //Se ejecuta una sola vez cuando abres la página
  useEffect(() => { cargar(); }, []);

  //Logica para el filtrado
  const productosFiltrados = productos.filter((p) => {
    const coincideNombre = p.nombre.toLowerCase().includes(filtroNombre.toLowerCase());
    const coincideEstado = filtroEstado === "todos" || p.estado.toLowerCase() === filtroEstado.toLowerCase();
    return coincideNombre && coincideEstado;
  });

  //Logica de Guardado
  const handleGuardar = async () => {
    if (!form.nombre || !form.precio) return alert("Completa los datos!!!");
    const url = editId ? `http://localhost:3000/productos/${editId}` : "http://localhost:3000/productos";
    await fetch(url, {
      method: editId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    //Limpia el formulario
    setForm({ nombre: "", categoria: "tecnología", precio: "", stock: "", estado: "disponible" });
    setEditId(null);
    await cargar(); 
  };

  //Eliminar, mensaje de confirmacion
  const handleEliminar = async (id: number) => {
    if (confirm("Eliminar registro?")) {
      await fetch(`http://localhost:3000/productos/${id}`, { method: "DELETE" });
      await cargar();
    }
  };

  return (
    <div className="dark min-h-screen bg-[#050505] text-white p-6 md:p-10 font-sans">
      {/* Titulo principal */}
      
      <header className="mb-14 flex flex-col items-center justify-center w-full">
        <h1 className="text-7xl font-black italic tracking-tighter flex items-center gap-4 uppercase">
          <Monitor size={60} strokeWidth={2} /> SOFTECH STORE
        </h1>
        <div className="h-1.5 w-32 bg-white mt-2 rounded-full opacity-10"></div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-7xl mx-auto">
        
        {/* Formulario */}
        <div className="lg:col-span-4">
          <Card className="bg-[#0f0f11] border-zinc-800 shadow-2xl sticky top-10">
            <CardHeader><CardTitle className="text-white text-lg font-bold uppercase tracking-widest text-center">Producto</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1"><label className="text-[10px] font-black text-zinc-500 uppercase">Nombre</label>
              <Input value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} className="bg-[#161618] border-zinc-800 text-white" /></div>
              
              {/* Select de categoria */}
              <div className="space-y-1"><label className="text-[10px] font-black text-zinc-500 uppercase">Categoría</label>
              <Select onValueChange={v => setForm({...form, categoria: v})} value={form.categoria}>
                <SelectTrigger className="bg-[#161618] border-zinc-800 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-zinc-800">
                  <SelectItem value="tecnología" className="text-white">Tecnología</SelectItem>
                  <SelectItem value="periféricos" className="text-white">Periféricos</SelectItem>
                  <SelectItem value="muebles" className="text-white">Muebles</SelectItem>
                  <SelectItem value="accesorios" className="text-white">Accesorios</SelectItem>
                </SelectContent>
              </Select></div>

              {/* Precio y Stock */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1"><label className="text-[10px] font-black text-zinc-500 uppercase">Precio S/</label><Input type="number" value={form.precio} onChange={e => setForm({...form, precio: e.target.value})} className="bg-[#161618] border-zinc-800 text-white" /></div>
                <div className="space-y-1"><label className="text-[10px] font-black text-zinc-500 uppercase">Stock</label><Input type="number" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} className="bg-[#161618] border-zinc-800 text-white" /></div>
              </div>

              {/* Select de estado */}
              <div className="space-y-1"><label className="text-[10px] font-black text-zinc-500 uppercase">Estado</label>
              <Select onValueChange={v => setForm({...form, estado: v})} value={form.estado}>
                <SelectTrigger className="bg-[#161618] border-zinc-800 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-zinc-800">
                  <SelectItem value="disponible" className="text-white">Disponible</SelectItem>
                  <SelectItem value="agotado" className="text-white">Agotado</SelectItem>
                  <SelectItem value="en oferta" className="text-white">En Oferta</SelectItem>
                </SelectContent>
              </Select></div>

              <Button onClick={handleGuardar} className="w-full bg-white text-black font-black h-12 mt-4 hover:bg-zinc-200 uppercase transition-all">
                {editId ? "Actualizar" : "Registrar"}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Contenido tabla y filtro */}
        <div className="lg:col-span-8 space-y-12">
          
          {/* Contadores */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[ {l:"TOTAL", v:stats.total, c:"text-white"}, {l:"DISPONIBLE", v:stats.disponible, c:"text-green-500"}, {l:"OFERTA", v:stats.oferta, c:"text-yellow-500"}, {l:"AGOTADO", v:stats.agotado, c:"text-red-500"} ].map(x => (
              <div key={x.l} className="bg-[#0f0f11] border border-zinc-800 p-6 rounded-2xl text-center">
                <p className="text-[10px] font-black text-zinc-600 mb-2 tracking-[0.2em]">{x.l}</p>
                <span className={`text-4xl font-black ${x.c}`}>{x.v}</span>
              </div>
            ))}
          </div>

          {/* Filtros y Tabla */}
          <div className="space-y-6">
            {/* Filtros */}
            <div className="flex gap-4">
              <div className="relative flex-1"><Search className="absolute left-4 top-4 text-zinc-600" size={20}/><Input placeholder="Buscar" className="pl-12 h-14 bg-[#0f0f11] border-zinc-800 rounded-xl text-white" value={filtroNombre} onChange={e => setFiltroNombre(e.target.value)}/></div>
              <Select onValueChange={setFiltroEstado} value={filtroEstado}>
                <SelectTrigger className="w-[240px] h-14 bg-[#0f0f11] border-zinc-800 rounded-xl font-bold text-white">
                  <SelectValue placeholder="Filtrar Estado" />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-zinc-800">
                  <SelectItem value="todos" className="text-white">Todos</SelectItem>
                  <SelectItem value="disponible" className="text-white">Disponibles</SelectItem>
                  <SelectItem value="en oferta" className="text-white">En Oferta</SelectItem>
                  <SelectItem value="agotado" className="text-white">Agotados</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="bg-[#0f0f11] border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
              {/* Tabla */}
              <Table>
                <TableHeader className="bg-[#161618]">
                  <TableRow>
                    <TableHead className="text-zinc-500 font-black pl-8 py-5 text-[10px] uppercase">Producto</TableHead>
                    <TableHead className="text-zinc-500 font-black text-[10px] uppercase">Categoría</TableHead>
                    <TableHead className="text-center text-zinc-500 font-black text-[10px] uppercase">Stock</TableHead>
                    <TableHead className="text-right text-zinc-500 font-black text-[10px] uppercase pr-6">Precio</TableHead>
                    <TableHead className="text-center text-zinc-500 font-black text-[10px] uppercase">Estado</TableHead>
                    <TableHead className="text-center text-zinc-500 font-black text-[10px] uppercase pr-8">Acción</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {productosFiltrados.map((p) => (
                    <TableRow key={p.id} className="border-zinc-800/40 hover:bg-white/[0.01]">
                      <TableCell className="font-bold text-zinc-100 pl-8 capitalize">{p.nombre}</TableCell>
                      <TableCell className="text-zinc-600 text-[11px] uppercase">{p.categoria}</TableCell>
                      <TableCell className="text-center font-mono text-zinc-400">{p.stock}</TableCell>
                      <TableCell className="text-right font-mono font-black text-white pr-6">S/ {Number(p.precio).toFixed(2)}</TableCell>
                      <TableCell className="text-center">
                        {(() => {
                          const est = p.estado.toLowerCase().trim();
                          if (est === 'disponible') return <span className="text-[9px] font-black uppercase px-2 py-1 rounded-md border border-green-500/30 bg-green-500/10 text-green-500">DISPONIBLE</span>;
                          if (est === 'en oferta') return <span className="text-[9px] font-black uppercase px-2 py-1 rounded-md border border-yellow-500/30 bg-yellow-500/10 text-yellow-500">EN OFERTA</span>;
                          return <span className="text-[9px] font-black uppercase px-2 py-1 rounded-md border border-red-500/30 bg-red-500/10 text-red-500">AGOTADO</span>;
                        })()}
                      </TableCell>
                      <TableCell className="text-center pr-8 flex justify-center gap-2 py-5">
                        <Button variant="ghost" size="icon" onClick={() => { setEditId(p.id); setForm({nombre: p.nombre, categoria: p.categoria, precio: p.precio.toString(), stock: p.stock.toString(), estado: p.estado}); }} className="h-8 w-8 text-zinc-400 hover:text-white"><Edit3 size={14}/></Button>
                        <Button variant="ghost" size="icon" onClick={() => handleEliminar(p.id)} className="h-8 w-8 text-zinc-400 hover:text-red-500"><Trash2 size={14}/></Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Graficos */}
          <div className="pt-16 border-t border-zinc-900">
            <h2 className="text-3xl font-black italic tracking-tighter uppercase mb-10 flex items-center gap-4 justify-center">
              <BarChart3 size={32} /> Análisis de Negocio
            </h2>
            <GraficosSoftTech data={datosGraficos} />
          </div>

        </div>
      </div>
    </div>
  );
}