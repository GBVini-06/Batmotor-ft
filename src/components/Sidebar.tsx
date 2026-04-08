import { Link, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();
  const perfil = localStorage.getItem("batmotor_perfil") || "FUNCIONARIO";

  function handleSair() {
    localStorage.removeItem("batmotor_perfil");
    navigate("/");
  }

  return (
    <div className="w-64 bg-blue-900 text-white h-screen p-6 flex flex-col shadow-xl shrink-0">
      <div className="mb-10 border-b border-blue-800 pb-4">
        <h2 className="text-3xl font-extrabold text-yellow-400 tracking-tight">BATMOTOR</h2>
        <p className="text-xs text-blue-200 mt-1 uppercase tracking-widest font-bold">PERFIL: {perfil}</p>
      </div>

      <nav className="flex flex-col gap-2">
        {/* TODOS TÊM ACESSO */}
        <Link to="/dashboard" className="hover:text-yellow-400 hover:bg-blue-800 p-2 rounded transition-all flex items-center gap-2">
          📊 Visão Geral (Gráficos)
        </Link>
        <Link to="/estoque" className="hover:text-yellow-400 hover:bg-blue-800 p-2 rounded transition-all flex items-center gap-2">
          📦 Produtos e Estoque
        </Link>
        
        {/* APENAS GERENTE E ADMIN TÊM ACESSO */}
        {(perfil === "GERENTE" || perfil === "ADMIN") && (
          <>
            <Link to="/movimentacoes" className="hover:text-yellow-400 hover:bg-blue-800 p-2 rounded transition-all flex items-center gap-2">
              🔄 Movimentações
            </Link>
            <Link to="/fornecedores" className="hover:text-yellow-400 hover:bg-blue-800 p-2 rounded transition-all flex items-center gap-2">
              🏭 Fornecedores
            </Link>
          </>
        )}
        
        {/* APENAS ADMIN TEM ACESSO */}
        {perfil === "ADMIN" && (
          <div className="mt-4 pt-4 border-t border-blue-800">
            <p className="text-xs text-blue-300 font-bold mb-2 ml-2">ADMINISTRAÇÃO</p>
            <Link to="/usuarios" className="hover:text-yellow-400 hover:bg-blue-800 p-2 rounded transition-all flex items-center gap-2">
              👥 Gestão de Funcionários
            </Link>
          </div>
        )}
      </nav>

      <button onClick={handleSair} className="mt-auto text-left text-yellow-500 hover:text-yellow-400 font-bold p-2">
        ⬅ Sair do Sistema
      </button>
    </div>
  );
}