// src/pages/Fornecedores.tsx
import { useState } from "react";
import { Navigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Modal from "../components/Modal";
import toast from "react-hot-toast";

// Criamos a interface para o TypeScript não reclamar
interface FornecedorProps {
  id: number;
  empresa: string;
  cnpj: string;
  material: string;
  avaliacao: string;
}

export default function Fornecedores() {
  const perfilAtual = localStorage.getItem("batmotor_perfil") || "FUNCIONARIO";

  const [fornecedores, setFornecedores] = useState<FornecedorProps[]>([
    { id: 1, empresa: "Mineração Alpha", cnpj: "12.345.678/0001-90", material: "Lítio Padrão", avaliacao: "Excelente" },
    { id: 2, empresa: "Cabos Tech", cnpj: "98.765.432/0001-10", material: "Fio de Cobre", avaliacao: "Regular" },
    { id: 3, empresa: "Metalúrgica XYZ", cnpj: "45.678.901/0001-23", material: "Carcaça de Aço", avaliacao: "Bom" },
  ]);

  // Controles do Modal
  const [modalAberto, setModalAberto] = useState(false);
  const [tipoModal, setTipoModal] = useState<'novo' | 'editar' | 'excluir'>('novo');
  const [fornecedorSelecionado, setFornecedorSelecionado] = useState<FornecedorProps | null>(null);

  // Proteção
  if (perfilAtual === "FUNCIONARIO") {
    return <Navigate to="/dashboard" />;
  }

  // Funções para abrir os modais
  function abrirModalNovo() {
    setTipoModal('novo');
    setFornecedorSelecionado(null);
    setModalAberto(true);
  }

  function abrirModalEditar(fornecedor: FornecedorProps) {
    setTipoModal('editar');
    setFornecedorSelecionado(fornecedor);
    setModalAberto(true);
  }

  function abrirModalExcluir(fornecedor: FornecedorProps) {
    setTipoModal('excluir');
    setFornecedorSelecionado(fornecedor);
    setModalAberto(true);
  }

  // Funções de Ação
  function handleSalvar(e: React.FormEvent) {
    e.preventDefault();
    toast.success(tipoModal === 'novo' ? 'Fornecedor adicionado!' : 'Fornecedor atualizado!');
    setModalAberto(false);
  }

  function handleExcluir() {
    if (fornecedorSelecionado) {
      setFornecedores(fornecedores.filter(f => f.id !== fornecedorSelecionado.id));
      toast.success('Fornecedor excluído com sucesso!');
    }
    setModalAberto(false);
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 p-10 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold text-blue-900">Gestão de Fornecedores</h1>
          <button onClick={abrirModalNovo} className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-2 px-4 rounded shadow-sm">
            + Novo Fornecedor
          </button>
        </div>

        <div className="bg-white rounded shadow-sm overflow-hidden border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-blue-900 text-white">
              <tr>
                <th className="p-4">Empresa</th>
                <th className="p-4">CNPJ</th>
                <th className="p-4">Material Principal</th>
                <th className="p-4">Avaliação</th>
                <th className="p-4 text-center">Ações</th>
              </tr>
            </thead>
            <tbody>
              {fornecedores.map((fornecedor) => (
                <tr key={fornecedor.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 font-bold text-blue-900">{fornecedor.empresa}</td>
                  <td className="p-4 text-gray-600 font-mono text-sm">{fornecedor.cnpj}</td>
                  <td className="p-4 text-gray-700">{fornecedor.material}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold 
                      ${fornecedor.avaliacao === 'Excelente' ? 'bg-green-100 text-green-700' : 
                        fornecedor.avaliacao === 'Bom' ? 'bg-blue-100 text-blue-700' : 
                        'bg-yellow-100 text-yellow-700'}`}>
                      {fornecedor.avaliacao}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex justify-center items-center gap-3">
                      <button 
                        onClick={() => abrirModalEditar(fornecedor)}
                        title="Editar Fornecedor"
                        className="p-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-600 hover:text-white transition-all shadow-sm hover:scale-110"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>

                      <button 
                        onClick={() => abrirModalExcluir(fornecedor)}
                        title="Excluir Fornecedor"
                        className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-600 hover:text-white transition-all shadow-sm hover:scale-110"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL DOS FORNECEDORES */}
      <Modal 
        isOpen={modalAberto} 
        onClose={() => setModalAberto(false)} 
        titulo={tipoModal === 'novo' ? 'Cadastrar Fornecedor' : tipoModal === 'editar' ? 'Editar Fornecedor' : 'Confirmar Exclusão'}
      >
        {tipoModal === 'excluir' ? (
          <div>
            <p className="text-gray-700 mb-6">Tem a certeza que deseja excluir o fornecedor <strong>{fornecedorSelecionado?.empresa}</strong>?</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setModalAberto(false)} className="px-4 py-2 text-gray-600 font-bold hover:bg-gray-100 rounded">Cancelar</button>
              <button onClick={handleExcluir} className="px-4 py-2 bg-red-600 text-white font-bold rounded hover:bg-red-700">Sim, Excluir</button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSalvar} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Nome da Empresa</label>
              <input type="text" required defaultValue={fornecedorSelecionado?.empresa} className="w-full border p-2 rounded" placeholder="Ex: Indústrias Wayne" />
            </div>
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">CNPJ</label>
              <input type="text" required defaultValue={fornecedorSelecionado?.cnpj} className="w-full border p-2 rounded" placeholder="00.000.000/0001-00" />
            </div>
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Material Principal</label>
              <input type="text" required defaultValue={fornecedorSelecionado?.material} className="w-full border p-2 rounded" placeholder="Ex: Lítio" />
            </div>
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Avaliação</label>
              <select defaultValue={fornecedorSelecionado?.avaliacao || "Bom"} className="w-full border p-2 rounded">
                <option value="Excelente">Excelente</option>
                <option value="Bom">Bom</option>
                <option value="Regular">Regular</option>
                <option value="Ruim">Ruim</option>
              </select>
            </div>
            <div className="flex justify-end gap-3 mt-4">
              <button type="button" onClick={() => setModalAberto(false)} className="px-4 py-2 text-gray-600 font-bold hover:bg-gray-100 rounded">Cancelar</button>
              <button type="submit" className="px-4 py-2 bg-blue-900 text-white font-bold rounded hover:bg-blue-800">Salvar Dados</button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}