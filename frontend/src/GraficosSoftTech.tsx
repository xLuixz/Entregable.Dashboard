//Frontend de Graficos
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";


const COLORS = ["#22c55e", "#3b82f6", "#eab308", "#ef4444", "#a855f7", "#ec4899"];

export default function GraficosSoftTech({ data }: { data: any[] }) {
  return (
    <div className="flex flex-col gap-10 mt-4">
        {/* Graficos Circular*/}
      <Card className="bg-[#0f0f11] border-zinc-800 shadow-2xl rounded-2xl overflow-hidden">
        <CardHeader className="border-b border-zinc-800/50 pb-6 text-center">
          <CardTitle className="text-white text-lg font-black uppercase tracking-widest">Distribución de Stock</CardTitle>
          <CardDescription className="text-zinc-500 text-[10px] uppercase">Cantidad de productos por rubro</CardDescription>
        </CardHeader>
        <CardContent className="h-[400px] pt-8">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} dataKey="cantidad" nameKey="name" cx="50%" cy="50%" innerRadius={80} outerRadius={110} paddingAngle={8} stroke="none">
                {data.map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#161618', border: '1px solid #27272a', borderRadius: '12px' }}
                itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
              />
              <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '11px', textTransform: 'uppercase', color: '#71717a', paddingTop: '20px' }}/>
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

        {/* Graficos de Barras */}
      <Card className="bg-[#0f0f11] border-zinc-800 shadow-2xl rounded-2xl overflow-hidden">
        <CardHeader className="border-b border-zinc-800/50 pb-6 text-center">
          <CardTitle className="text-white text-lg font-black uppercase tracking-widest">Inversión por Rubro</CardTitle>
          <CardDescription className="text-zinc-500 text-[10px] uppercase">Valor monetario acumulado (S/)</CardDescription>
        </CardHeader>
        <CardContent className="h-[400px] pt-10 px-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#18181b" vertical={false} />
              <XAxis dataKey="name" stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} tick={{ fill: '#71717a' }} />
              <YAxis stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(value) => `S/${value}`} />
              <Tooltip 
                cursor={{fill: '#ffffff05'}}
                contentStyle={{ backgroundColor: '#161618', border: '1px solid #27272a', borderRadius: '12px' }}
                itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
              />
              <Bar dataKey="valorTotal" radius={[8, 8, 0, 0]} barSize={50}>
                {data.map((_, index) => <Cell key={`cell-bar-${index}`} fill={COLORS[index % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}