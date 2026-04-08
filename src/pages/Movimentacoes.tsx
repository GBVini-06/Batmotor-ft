// src/pages/Movimentacoes.tsx
import { useState } from "react";
import { Navigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Modal from "../components/Modal";
import toast from "react-hot-toast";

export default function Movimentacoes() {
  const perfilAtual = localStorage.getItem("batmotor_perfil") || "FUNCIONARIO";
  
  const [movimentacoes] = useState([
    { id: 101, tipo: "ENTRADA", produto: "Lítio Padrão", quantidade: 500, data: "07/04/2026", responsavel: "Carlos Silva" },
    { id: 102, tipo: "SAÍDA", produto: "Fio de Cobre", quantidade: 30, data: "06/04/2026", responsavel: "Mariana Costa" },
  ]);

  const [modalAberto, setModalAberto] = useState(false);

  if (perfilAtual === "FUNCIONARIO") {
    return <Navigate to="/dashboard" />;
  }

  function handleSalvar(e: React.FormEvent) {
    e.preventDefault();
    toast.success('Movimentação registrada com sucesso!');
    setModalAberto(false);
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-10 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold text-blue-900">Histórico de Movimentações</h1>
          <button onClick={() => setModalAberto(true)} className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-2 px-4 rounded shadow-sm">
            Registrar Movimentação
          </button>
        </div>

        <div className="bg-white rounded shadow-sm overflow-hidden border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-blue-900 text-white">
              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">Tipo</th>
                <th className="p-4">Produto</th>
                <th className="p-4 text-center">Qtd</th>
                <th className="p-4">Responsável</th>
              </tr>
            </thead>
            <tbody>
              {movimentacoes.map((mov) => (
                <tr key={mov.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 text-gray-500 font-mono text-sm">#{mov.id}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${mov.tipo === 'ENTRADA' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {mov.tipo}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-blue-900">{mov.produto}</td>
                  <td className="p-4 text-center font-black text-lg">{mov.quantidade}</td>
                  <td className="p-4 text-gray-700">{mov.responsavel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={modalAberto} onClose={() => setModalAberto(false)} titulo="Nova Movimentação">
        <form onSubmit={handleSalvar} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-bold text-blue-900 mb-1">Tipo de Movimentação</label>
            <select className="w-full border p-2 rounded">
              <option value="ENTRADA">Entrada (Adicionar ao Estoque)</option>
              <option value="SAIDA">Saída (Retirar do Estoque)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-blue-900 mb-1">Produto</label>
            <select className="w-full border p-2 rounded">
              <option>Lítio Padrão</option>
              <option>Fio de Cobre</option>
              <option>Carcaça de Aço</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-blue-900 mb-1">Quantidade</label>
            <input type="number" required className="w-full border p-2 rounded" placeholder="Ex: 50" />
          </div>
          <div className="flex justify-end gap-3 mt-4">
            <button type="button" onClick={() => setModalAberto(false)} className="px-4 py-2 text-gray-600 font-bold hover:bg-gray-100 rounded">Cancelar</button>
            <button type="submit" className="px-4 py-2 bg-blue-900 text-white font-bold rounded hover:bg-blue-800">Confirmar</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}