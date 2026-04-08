import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

export default function Cadastro() {
  const navigate = useNavigate();

  function handleCadastro(e: React.FormEvent) {
    e.preventDefault();
    // Simula a criação da conta
    toast.success("Conta criada com sucesso! Aguarde aprovação.");
    navigate("/"); // Volta para o login
  }

  return (
    <div className="h-screen bg-slate-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Novo Registo</h2>
        
        <form onSubmit={handleCadastro} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nome Completo</label>
            <input type="text" required className="w-full border border-slate-300 rounded-md p-2" placeholder="João Silva" />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">E-mail Corporativo</label>
            <input type="email" required className="w-full border border-slate-300 rounded-md p-2" placeholder="nome@batmotor.com" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Cargo/Setor</label>
            <select className="w-full border border-slate-300 rounded-md p-2 text-slate-700">
              <option>Estoquista Nível 1</option>
              <option>Estoquista Nível 2</option>
              <option>Supervisor de Almoxarifado</option>
            </select>
          </div>

          <button type="submit" className="w-full bg-slate-800 text-white py-2 rounded hover:bg-slate-900 transition-colors font-semibold mt-4">
            Solicitar Acesso
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-500">
          Já tem conta? <Link to="/" className="text-blue-600 hover:underline font-medium">Voltar ao Login</Link>
        </div>
      </div>
    </div>
  );
}