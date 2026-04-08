import { useState } from "react";
import { Navigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Modal from "../components/Modal";
import toast from "react-hot-toast";

// 1. Aqui criamos a regra para o TypeScript parar de reclamar do "any"
interface UsuarioProps {
  id: number;
  nome: string;
  email: string;
  role: string;
  ativo: boolean;
}

export default function Usuarios() {
  const perfilAtual = localStorage.getItem("batmotor_perfil");

  // 2. Avisamos ao useState que a lista é feita de "UsuarioProps"
  const [usuarios, setUsuarios] = useState<UsuarioProps[]>([
    { id: 1, nome: "Carlos Silva", email: "carlos@batmotor.com", role: "ADMIN", ativo: true },
    { id: 2, nome: "Mariana Costa", email: "mariana@batmotor.com", role: "GERENTE", ativo: true },
    { id: 3, nome: "João Souza", email: "joao@batmotor.com", role: "FUNCIONARIO", ativo: false },
  ]);

  const [modalAberto, setModalAberto] = useState(false);
  const [tipoModal, setTipoModal] = useState<'novo' | 'editar' | 'excluir'>('novo');
  
  // 3. Trocamos o "any" por UsuarioProps | null
  const [userSelecionado, setUserSelecionado] = useState<UsuarioProps | null>(null);

  if (perfilAtual !== "ADMIN") {
    return <Navigate to="/dashboard" />;
  }

  function abrirModalNovo() {
    setTipoModal('novo');
    setUserSelecionado(null);
    setModalAberto(true);
  }

  // 4. Trocamos o "user: any" por "user: UsuarioProps"
  function abrirModalEditar(user: UsuarioProps) {
    setTipoModal('editar');
    setUserSelecionado(user);
    setModalAberto(true);
  }

  // 5. Trocamos o "user: any" por "user: UsuarioProps"
  function abrirModalExcluir(user: UsuarioProps) {
    setTipoModal('excluir');
    setUserSelecionado(user);
    setModalAberto(true);
  }

  function handleSalvar(e: React.FormEvent) {
    e.preventDefault();
    toast.success(tipoModal === 'novo' ? 'Funcionário adicionado!' : 'Dados atualizados!');
    setModalAberto(false);
  }

  function handleExcluir() {
    if (userSelecionado) {
      setUsuarios(usuarios.filter(u => u.id !== userSelecionado.id));
      toast.success('Funcionário excluído com sucesso!');
    }
    setModalAberto(false);
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-10 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold text-blue-900">Gestão de Funcionários</h1>
          <button onClick={abrirModalNovo} className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-2 px-4 rounded shadow-sm">
            + Novo Funcionário
          </button>
        </div>

        <div className="bg-white rounded shadow-sm overflow-hidden border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-blue-900 text-white">
              <tr>
                <th className="p-4">Nome</th>
                <th className="p-4">E-mail Corporativo</th>
                <th className="p-4">Perfil</th>
                <th className="p-4 text-center">Ações</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((user) => (
                <tr key={user.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 font-bold text-blue-900">{user.nome}</td>
                  <td className="p-4 text-gray-600">{user.email}</td>
                  <td className="p-4 font-semibold text-gray-700">{user.role}</td>
                  <td className="p-4 text-center">
                    <button onClick={() => abrirModalEditar(user)} className="text-blue-600 font-bold hover:underline mr-4">Editar</button>
                    <button onClick={() => abrirModalExcluir(user)} className="text-red-600 font-bold hover:underline">Excluir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal 
        isOpen={modalAberto} 
        onClose={() => setModalAberto(false)} 
        titulo={tipoModal === 'novo' ? 'Cadastrar Funcionário' : tipoModal === 'editar' ? 'Editar Funcionário' : 'Confirmar Exclusão'}
      >
        {tipoModal === 'excluir' ? (
          <div>
            <p className="text-gray-700 mb-6">Tem a certeza que deseja excluir o funcionário <strong>{userSelecionado?.nome}</strong>?</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setModalAberto(false)} className="px-4 py-2 text-gray-600 font-bold hover:bg-gray-100 rounded">Cancelar</button>
              <button onClick={handleExcluir} className="px-4 py-2 bg-red-600 text-white font-bold rounded hover:bg-red-700">Sim, Excluir</button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSalvar} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Nome Completo</label>
              <input type="text" required defaultValue={userSelecionado?.nome} className="w-full border p-2 rounded" placeholder="Ex: Batman da Silva" />
            </div>
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">E-mail</label>
              <input type="email" required defaultValue={userSelecionado?.email} className="w-full border p-2 rounded" placeholder="exemplo@batmotor.com" />
            </div>
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Nível de Acesso</label>
              <select defaultValue={userSelecionado?.role || "FUNCIONARIO"} className="w-full border p-2 rounded">
                <option value="FUNCIONARIO">Funcionário</option>
                <option value="GERENTE">Gerente</option>
                <option value="ADMIN">Administrador</option>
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