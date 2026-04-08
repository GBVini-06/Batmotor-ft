import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-center p-6">
      {/* O número 404 gigante com a cor da marca */}
      <h1 className="text-9xl font-black text-blue-900 mb-4 drop-shadow-md">404</h1>
      
      {/* Mensagens de erro amigáveis */}
      <h2 className="text-3xl font-bold text-gray-800 mb-2">Página não encontrada</h2>
      <p className="text-gray-500 mb-8 max-w-md text-lg">
        Parece que você tentou acessar uma área do almoxarifado que não existe, foi movida ou você não tem permissão para visualizar.
      </p>
      
      {/* Botão para voltar em segurança */}
      <Link 
        to="/dashboard" 
        className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-3 px-8 rounded-lg transition-colors shadow-md text-lg"
      >
        Voltar para o Início
      </Link>
    </div>
  );
}