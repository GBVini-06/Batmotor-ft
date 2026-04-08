import { useRef } from "react";
import toast from "react-hot-toast";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LabelList } from "recharts";
import { toPng } from "html-to-image";
import jsPDF from "jspdf";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  const relatorioRef = useRef<HTMLDivElement>(null);

  // Mock de dados para os alertas (Imagem 2)
  const itensAlerta = [
    { id: 1, produto: "Fio de Cobre", qtd: 12, status: "CRÍTICO" },
    { id: 2, produto: "Lítio Padrão", qtd: 85, status: "ALERTA" },
  ];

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

  const CORES = ['#1e3a8a', '#facc15', '#3b82f6'];

  async function exportarParaPDF() {
    const elemento = relatorioRef.current;
    if (!elemento) return;
    const toastId = toast.loading('Exportando relatório...');
    try {
      const imagemData = await toPng(elemento, { backgroundColor: '#ffffff', pixelRatio: 2 });
      const pdf = new jsPDF('landscape', 'mm', 'a4');
      const larguraPdf = pdf.internal.pageSize.getWidth();
      const alturaPdf = (elemento.offsetHeight * larguraPdf) / elemento.offsetWidth;
      pdf.addImage(imagemData, 'PNG', 0, 10, larguraPdf, alturaPdf);
      pdf.save('Relatorio_Geral_Batmotor.pdf');
      toast.success('Relatório exportado!', { id: toastId });
    } catch (erro) {
      toast.error('Erro ao exportar PDF.', { id: toastId });
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-10 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold text-blue-900">Visão Geral</h1>
          <button onClick={exportarParaPDF} className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-2 px-4 rounded shadow-sm transition-transform active:scale-95">
            📄 Exportar PDF
          </button>
        </div>

        <div ref={relatorioRef} className="space-y-6">
          {/* Container de Gráficos - Tamanho reduzido para h-[320px] */}
          <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 h-[320px]">

              {/* Gráfico de Barras */}
              <div className="flex flex-col">
                <h2 className="text-lg font-bold text-blue-900 mb-4 text-center">Consumo Mensal de Matéria-Prima</h2>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dadosConsumo} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="mes" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip cursor={{ fill: '#f8fafc' }} />
                    <Legend iconType="circle" />
                    <Bar dataKey="Litio" name="Lítio Padrão" fill="#1e3a8a" radius={[4, 4, 0, 0]}>
                      <LabelList dataKey="Litio" position="top" style={{ fill: '#1e3a8a', fontSize: '12px', fontWeight: 'bold' }} />
                    </Bar>
                    <Bar dataKey="Cobre" name="Fio de Cobre" fill="#facc15" radius={[4, 4, 0, 0]}>
                      <LabelList dataKey="Cobre" position="top" style={{ fill: '#b45309', fontSize: '12px', fontWeight: 'bold' }} />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Gráfico de Pizza */}
              <div className="flex flex-col">
                <h2 className="text-lg font-bold text-blue-900 mb-4 text-center">Distribuição por Categoria</h2>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={dadosCategorias}
                      cx="50%"
                      cy="45%"
                      innerRadius={60}
                      outerRadius={85}
                      paddingAngle={8}
                      dataKey="value"
                      label={({ name, percent }) =>
                        percent !== undefined ? `${name} ${(percent * 100).toFixed(0)}%` : ""
                      }
                    >
                      {dadosCategorias.map((_entry, index) => (
                        <Cell key={`cell-${index}`} fill={CORES[index % CORES.length]} stroke="none" />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Seção 3: Alerta de Estoque Baixo (Conforme imagem enviada) */}
          <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
            <div className="bg-blue-900 p-4 flex items-center gap-2">
              <span className="text-yellow-400">⚠️</span>
              <h2 className="text-white font-bold">Aviso de Estoque Baixo</h2>
            </div>

            <div className="p-6">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-100 text-blue-900 text-sm font-bold uppercase tracking-wider">
                    <th className="pb-3">Nome do Produto</th>
                    <th className="pb-3 text-center">Quantidade</th>
                    <th className="pb-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {itensAlerta.map((item) => (
                    <tr key={item.id} className="text-gray-700">
                      <td className="py-4 font-medium">{item.produto}</td>
                      <td className="py-4 text-center font-bold">{item.qtd}</td>
                      <td className="py-4 text-right">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.status === 'CRÍTICO' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'
                          }`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}