// src/pages/Estoque.tsx
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Modal from "../components/Modal";
import toast from "react-hot-toast";

export default function Estoque() {
  const perfilAtual = localStorage.getItem("batmotor_perfil") || "FUNCIONARIO";
  const podeEditar = perfilAtual === "ADMIN" || perfilAtual === "GERENTE";

  const [materiais] = useState([
    { id: 1, nome: "Lítio Padrão", categoria: "Bateria", quantidade: 450, status: "Normal" },
    { id: 2, nome: "Fio de Cobre", categoria: "Motor", quantidade: 12, status: "Crítico" },
  ]);

  const [modalAberto, setModalAberto] = useState(false);

  function handleSalvar(e: React.FormEvent) {
    e.preventDefault();
    toast.success('Produto salvo com sucesso!');
    setModalAberto(false);
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-10 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold text-blue-900">Catálogo de Produtos</h1>
          {podeEditar && (
            <button onClick={() => setModalAberto(true)} className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-2 px-4 rounded shadow-sm">
              + Novo Produto
            </button>
          )}
        </div>

        <div className="bg-white rounded shadow-sm overflow-hidden border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-blue-900 text-white">
              <tr>
                <th className="p-4">Produto</th>
                <th className="p-4">Categoria</th>
                <th className="p-4 text-center">Estoque</th>
                <th className="p-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {materiais.map((item) => (
                <tr key={item.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 font-bold text-blue-900">{item.nome}</td>
                  <td className="p-4 text-gray-600">{item.categoria}</td>
                  <td className="p-4 text-center font-black text-lg">{item.quantidade}</td>
                  <td className="p-4 text-center">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${item.status === 'Crítico' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={modalAberto} onClose={() => setModalAberto(false)} titulo="Cadastrar Produto">
        <form onSubmit={handleSalvar} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-bold text-blue-900 mb-1">Nome do Produto</label>
            <input type="text" required className="w-full border p-2 rounded" placeholder="Ex: Bobina de Aço" />
          </div>
          <div>
            <label className="block text-sm font-bold text-blue-900 mb-1">Categoria</label>
            <select className="w-full border p-2 rounded">
              <option>Bateria</option>
              <option>Motor</option>
              <option>Estrutura</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-blue-900 mb-1">Quantidade Inicial</label>
            <input type="number" required className="w-full border p-2 rounded" placeholder="0" />
          </div>
          <div className="flex justify-end gap-3 mt-4">
            <button type="button" onClick={() => setModalAberto(false)} className="px-4 py-2 text-gray-600 font-bold hover:bg-gray-100 rounded">Cancelar</button>
            <button type="submit" className="px-4 py-2 bg-blue-900 text-white font-bold rounded hover:bg-blue-800">Salvar Produto</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}