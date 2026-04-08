// src/pages/Dashboard.tsx
import { useEffect, useRef } from "react";
import toast from "react-hot-toast";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { toPng } from "html-to-image";
import jsPDF from "jspdf";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  const relatorioRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    toast.error('Atenção: O estoque de Fio de Cobre está baixo!');
  }, []);

  const dadosConsumo = [
    { mes: 'Jan', Litio: 400, Cobre: 240 },
    { mes: 'Fev', Litio: 300, Cobre: 139 },
    { mes: 'Mar', Litio: 200, Cobre: 980 },
  ];

  const dadosCategorias = [
    { name: 'Baterias', value: 400 },
    { name: 'Motores', value: 300 },
    { name: 'Estruturas', value: 300 },
  ];
  
  const CORES = ['#1e3a8a', '#facc15', '#3b82f6']; // Azul Escuro, Amarelo, Azul Claro

  async function exportarParaPDF() {
    const elemento = relatorioRef.current;
    
    if (!elemento) return;
    
    const toastId = toast.loading('A gerar o documento PDF...');
    
    try {
      const imagemData = await toPng(elemento, { backgroundColor: '#ffffff', pixelRatio: 2 });
      const pdf = new jsPDF('landscape', 'mm', 'a4');
      
      const larguraElemento = elemento.offsetWidth;
      const alturaElemento = elemento.offsetHeight;
      const larguraPdf = pdf.internal.pageSize.getWidth();
      const alturaPdf = (alturaElemento * larguraPdf) / larguraElemento;
      
      pdf.addImage(imagemData, 'PNG', 0, 10, larguraPdf, alturaPdf);
      pdf.save('Relatorio_Batmotor.pdf');
      
      toast.success('PDF exportado com sucesso!', { id: toastId });
    } catch (erro) {
      console.error("Erro ao gerar PDF:", erro); // Correção do erro da linha vermelha
      toast.error('Falha ao gerar o PDF.', { id: toastId });
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-10 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold text-blue-900">Visão Geral</h1>
          <button onClick={exportarParaPDF} className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-2 px-4 rounded shadow-sm">
            📄 Exportar PDF
          </button>
        </div>

        <div ref={relatorioRef} className="bg-white p-6 rounded shadow border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-80">
            
            {/* Gráfico de Barras */}
            <div>
              <h2 className="text-lg font-bold text-blue-900 mb-4 text-center">Consumo Mensal</h2>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dadosConsumo}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="mes" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Litio" name="Lítio Padrão" fill="#1e3a8a" /> 
                  <Bar dataKey="Cobre" name="Fio de Cobre" fill="#facc15" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Gráfico de Pizza */}
            <div>
              <h2 className="text-lg font-bold text-blue-900 mb-4 text-center">Distribuição de Estoque</h2>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie 
                    data={dadosCategorias} 
                    cx="50%" 
                    cy="50%" 
                    innerRadius={60} 
                    outerRadius={100} 
                    paddingAngle={5} 
                    dataKey="value" 
                    label
                  >
                    {dadosCategorias.map((_entry, index) => (
                      <Cell key={`cell-${index}`} fill={CORES[index % CORES.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}