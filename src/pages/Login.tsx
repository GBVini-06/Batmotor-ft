import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [perfil, setPerfil] = useState("FUNCIONARIO");

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    localStorage.setItem("batmotor_perfil", perfil);
    navigate('/dashboard');
  }

  return (
    <div className="h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96 border-t-4 border-yellow-400">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-blue-900">BATMOTOR</h1>
          <p className="text-blue-600 text-sm font-medium mt-1">Portal de Acesso</p>
        </div>
        
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-bold text-blue-900 mb-1">E-mail</label>
            <input type="email" required className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-yellow-400 outline-none" placeholder="exemplo@batmotor.com" />
          </div>

          <div>
            <label className="block text-sm font-bold text-blue-900 mb-1">Palavra-passe</label>
            <input type="password" required className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-yellow-400 outline-none" placeholder="••••••••" />
          </div>

          {/* O NOVO SELETOR DE PERFIS */}
          <div className="p-3 bg-blue-50 rounded border border-blue-100">
            <label className="block text-xs font-bold text-blue-800 mb-1">Simular Nível de Acesso:</label>
            <select value={perfil} onChange={(e) => setPerfil(e.target.value)} className="w-full p-1 rounded border border-blue-200 text-sm bg-white font-semibold">
              <option value="FUNCIONARIO">Funcionário (Apenas Leitura)</option>
              <option value="GERENTE">Gerente (Operação Total)</option>
              <option value="ADMIN">Admin (Acesso Total + Usuários)</option>
            </select>
          </div>
          
          <button type="submit" className="w-full bg-yellow-400 text-blue-900 py-2 rounded hover:bg-yellow-500 transition-colors font-bold text-lg mt-2 shadow-sm">
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}