import { useState } from "react";
import { Navigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Modal from "../components/Modal";
import toast from "react-hot-toast";

// Interface atualizada com os novos campos da imagem
interface Movimentacao {
  id: number;
  tipo: "ENTRADA" | "SAÍDA";
  produto: string;
  quantidade: number;
  data: string;
  responsavel: string;
  solicitante: string;   // Novo
  motivo: string;        // Novo
  setorDestino: string;  // Novo
  status: "CONCLUÍDO" | "AGUARDANDO APROVAÇÃO";
}

export default function Movimentacoes() {
  const perfilAtual = localStorage.getItem("batmotor_perfil") || "FUNCIONARIO";
  
  const [movimentacoes, setMovimentacoes] = useState<Movimentacao[]>([
    { 
      id: 101, tipo: "ENTRADA", produto: "Lítio Padrão", quantidade: 500, 
      data: "07/04/2026", responsavel: "Carlos Silva", solicitante: "Almoxarifado", 
      motivo: "Reposição de Estoque", setorDestino: "Estoque Central", status: "CONCLUÍDO" 
    },
    { 
      id: 103, tipo: "SAÍDA", produto: "Carcaça de Aço", quantidade: 850, 
      data: "08/04/2026", responsavel: "Admin BatMotor", solicitante: "Eng. Ricardo", 
      motivo: "Produção Lote 44", setorDestino: "Linha de Montagem", status: "AGUARDANDO APROVAÇÃO" 
    },
  ]);

  const [modalAberto, setModalAberto] = useState(false);
  
  // Estados do formulário
  const [tipo, setTipo] = useState<"ENTRADA" | "SAÍDA">("ENTRADA");
  const [produto, setProduto] = useState("Lítio Padrão");
  const [quantidade, setQuantidade] = useState("");
  const [solicitante, setSolicitante] = useState("");
  const [motivo, setMotivo] = useState("");
  const [setor, setSetor] = useState("");

  if (perfilAtual === "FUNCIONARIO") {
    return <Navigate to="/dashboard" />;
  }

  function handleSalvar(e: React.FormEvent) {
    e.preventDefault();
    const qtdNum = Number(quantidade);
    const precisaAprovacao = tipo === "SAÍDA" && qtdNum > 100;

    const novaMov: Movimentacao = {
      id: Math.floor(Math.random() * 1000),
      tipo,
      produto,
      quantidade: qtdNum,
      data: new Date().toLocaleDateString('pt-BR'),
      responsavel: "Admin BatMotor",
      solicitante,
      motivo,
      setorDestino: setor,
      status: precisaAprovacao ? "AGUARDANDO APROVAÇÃO" : "CONCLUÍDO"
    };

    setMovimentacoes([novaMov, ...movimentacoes]);
    
    if (precisaAprovacao) {
      toast.error('Saída de grande volume! Aguardando aprovação.');
    } else {
      toast.success('Movimentação registrada!');
    }

    // Limpar campos e fechar modal
    setModalAberto(false);
    setQuantidade("");
    setSolicitante("");
    setMotivo("");
    setSetor("");
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-10 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold text-blue-900">Histórico de Movimentações</h1>
          <button onClick={() => setModalAberto(true)} className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-2 px-4 rounded shadow-md transition-all active:scale-95">
            + Registrar Movimentação
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-blue-900 text-white">
              <tr>
                <th className="p-4">Tipo</th>
                <th className="p-4">Produto</th>
                <th className="p-4">Solicitante</th>
                <th className="p-4">Setor Destino</th>
                <th className="p-4 text-center">Qtd</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {movimentacoes.map((mov) => (
                <tr key={mov.id} className="border-b hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold ${mov.tipo === 'ENTRADA' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {mov.tipo}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-blue-900">{mov.produto}</td>
                  <td className="p-4 text-gray-700">{mov.solicitante}</td>
                  <td className="p-4 text-gray-700">{mov.setorDestino}</td>
                  <td className="p-4 text-center font-black text-lg">{mov.quantidade}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold shadow-sm ${
                      mov.status === 'AGUARDANDO APROVAÇÃO' 
                        ? 'bg-orange-100 text-orange-700 border border-orange-200' 
                        : 'bg-blue-50 text-blue-600'
                    }`}>
                      {mov.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={modalAberto} onClose={() => setModalAberto(false)} titulo="Nova Movimentação">
        <form onSubmit={handleSalvar} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Tipo</label>
              <select 
                value={tipo} 
                onChange={(e) => setTipo(e.target.value as "ENTRADA" | "SAÍDA")}
                className="w-full border p-2 rounded outline-none focus:ring-2 focus:ring-blue-900"
              >
                <option value="ENTRADA">Entrada</option>
                <option value="SAÍDA">Saída</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Produto</label>
              <select 
                value={produto} 
                onChange={(e) => setProduto(e.target.value)}
                className="w-full border p-2 rounded outline-none focus:ring-2 focus:ring-blue-900"
              >
                <option>Lítio Padrão</option>
                <option>Fio de Cobre</option>
                <option>Carcaça de Aço</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-blue-900 mb-1">Solicitante (Nome)</label>
            <input 
              type="text" required value={solicitante}
              onChange={(e) => setSolicitante(e.target.value)}
              className="w-full border p-2 rounded outline-none focus:ring-2 focus:ring-blue-900" 
              placeholder="Ex: Eng. Ricardo"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Setor Destino</label>
              <input 
                type="text" required value={setor}
                onChange={(e) => setSetor(e.target.value)}
                className="w-full border p-2 rounded outline-none focus:ring-2 focus:ring-blue-900" 
                placeholder="Ex: Produção"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Quantidade</label>
              <input 
                type="number" required value={quantidade}
                onChange={(e) => setQuantidade(e.target.value)}
                className="w-full border p-2 rounded outline-none focus:ring-2 focus:ring-blue-900" 
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-blue-900 mb-1">Motivo da Movimentação</label>
            <textarea 
              required value={motivo}
              onChange={(e) => setMotivo(e.target.value)}
              className="w-full border p-2 rounded outline-none focus:ring-2 focus:ring-blue-900 h-20"
              placeholder="Descreva o motivo..."
            ></textarea>
          </div>

          {tipo === "SAÍDA" && Number(quantidade) > 100 && (
            <p className="text-orange-600 text-[11px] font-bold italic">
              ⚠️ Saídas acima de 100 unidades exigem aprovação posterior.
            </p>
          )}

          <div className="flex justify-end gap-3 mt-2">
            <button type="button" onClick={() => setModalAberto(false)} className="px-4 py-2 text-gray-600 font-bold hover:bg-gray-100 rounded">Cancelar</button>
            <button type="submit" className="px-4 py-2 bg-blue-900 text-white font-bold rounded hover:bg-blue-800 transition-colors">Confirmar Registro</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}