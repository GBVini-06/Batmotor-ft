import { BrowserRouter, Routes, Route } from "react-router-dom";

// Importação de todas as páginas
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Estoque from "./pages/Estoque";
import Movimentacoes from "./pages/Movimentacoes";
import Fornecedores from "./pages/Fornecedores";
import Usuarios from "./pages/Usuarios";
import NotFound from "./pages/NotFound"; // A nossa página 404

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rota inicial (Login) */}
        <Route path="/" element={<Login />} />
        
        {/* Rotas do Sistema */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/estoque" element={<Estoque />} />
        <Route path="/movimentacoes" element={<Movimentacoes />} />
        <Route path="/fornecedores" element={<Fornecedores />} />
        <Route path="/usuarios" element={<Usuarios />} />
        
        {/* Rota de segurança para links que não existem */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}