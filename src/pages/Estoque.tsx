import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Modal from "../components/Modal";
import toast from "react-hot-toast";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable"; 

interface Material {
  id: number;
  nome: string;
  categoria: string;
  quantidade: number;
  status: string;
  dataCriacao: string;
  fornecedor: string;
  preco: number;
  ultimaAtualizacao?: string;
  qtdMinima?: number;
  qtdMaxima?: number;
  imagem?: string;
}

export default function Estoque() {
  const perfilAtual = localStorage.getItem("batmotor_perfil") || "FUNCIONARIO";
  const podeEditar = perfilAtual === "ADMIN" || perfilAtual === "GERENTE";

  const [materiais, setMateriais] = useState<Material[]>([
    { id: 1, nome: "Lítio Padrão", categoria: "Bateria", quantidade: 450, status: "Normal", dataCriacao: "01/04/2026", fornecedor: "Global Energy", preco: 150.00, qtdMinima: 100, qtdMaxima: 1000, imagem: "https://via.placeholder.com/40" },
    { id: 2, nome: "Fio de Cobre", categoria: "Motor", quantidade: 12, status: "Crítico", dataCriacao: "05/04/2026", fornecedor: "Metais Brasil", preco: 85.50, qtdMinima: 50, qtdMaxima: 500, imagem: "https://via.placeholder.com/40" },
    { id: 3, nome: "Solda Estanho", categoria: "Motor", quantidade: 5, status: "Crítico", dataCriacao: "07/04/2026", fornecedor: "Tech Componentes", preco: 42.00, qtdMinima: 20, qtdMaxima: 100, imagem: "https://via.placeholder.com/40" },
  ]);

  const [modalCadastroAberto, setModalCadastroAberto] = useState(false);
  const [modalEdicaoAberto, setModalEdicaoAberto] = useState(false);
  const [modalExcluirAberto, setModalExcluirAberto] = useState(false);
  const [produtoParaAcao, setProdutoParaAcao] = useState<Material | null>(null);

  const [pesquisa, setPesquisa] = useState("");
  const [filtroCategoria, setFiltroCategoria] = useState("");

  const dataHoje = new Date().toLocaleDateString('pt-BR');
  const agora = new Date().toLocaleString('pt-BR');

  const formatarID = (id: number) => String(id).padStart(4, '0');
  const formatarMoeda = (valor: number) => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const materiaisExibidos = materiais.filter(item => {
    const matchesPesquisa = item.nome.toLowerCase().includes(pesquisa.toLowerCase());
    const matchesCategoria = filtroCategoria === "" || item.categoria === filtroCategoria;
    return matchesPesquisa && matchesCategoria;
  });

  const exportarPDF = () => {
    try {
      const doc = new jsPDF();
      const tableColumn = ["ID", "Nome do Produto", "Categoria", "Fornecedor", "Preço", "Estoque", "Status"];
      const tableRows: any[] = [];

      materiaisExibidos.forEach(item => {
        const itemData = [
          formatarID(item.id),
          item.nome,
          item.categoria,
          item.fornecedor,
          formatarMoeda(item.preco || 0),
          item.quantidade,
          item.status
        ];
        tableRows.push(itemData);
      });

      doc.text("Catálogo de Produtos - Batmotor", 14, 15);
      autoTable(doc, {
        head: [tableColumn],
        body: tableRows,
        startY: 20,
        theme: 'grid',
        headStyles: { fillColor: [30, 58, 138] },
        styles: { fontSize: 10 }
      });

      doc.save(`lista_produtos_${new Date().getTime()}.pdf`);
      toast.success("PDF gerado com sucesso!");
    } catch (error) {
      console.error("Erro ao exportar PDF:", error);
      toast.error("Erro ao gerar o PDF.");
    }
  };

  const abrirEdicao = (produto: Material) => {
    setProdutoParaAcao(produto);
    setModalEdicaoAberto(true);
  };

  const abrirExcluir = (produto: Material) => {
    setProdutoParaAcao(produto);
    setModalExcluirAberto(true);
  };

  function handleSalvarNovo(e: React.FormEvent) {
    e.preventDefault();
    toast.success('Produto cadastrado com sucesso!');
    setModalCadastroAberto(false);
  }

  function handleSalvarEdicao(e: React.FormEvent) {
    e.preventDefault();
    toast.success('Produto atualizado com sucesso!');
    setModalEdicaoAberto(false);
    setProdutoParaAcao(null);
  }

  function confirmarExclusao() {
    toast.success('Produto excluído com sucesso!');
    setModalExcluirAberto(false);
    setProdutoParaAcao(null);
  }

  const fornecedoresOpcionais = [
    "Global Energy", "Metais Brasil", "Tech Componentes", "EletroVolts", "Indústria X", "Outros"
  ];

  const categoriasUnicas = Array.from(new Set(materiais.map(m => m.categoria)));

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-10 overflow-y-auto">
        
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-extrabold text-blue-900">Catálogo de Produtos</h1>
        </div>

        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="flex flex-1 max-w-2xl gap-2">
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input 
                type="text" 
                placeholder="Pesquisar produtos..." 
                value={pesquisa}
                onChange={(e) => setPesquisa(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 outline-none shadow-sm transition-all"
              />
            </div>

            <select
              value={filtroCategoria}
              onChange={(e) => setFiltroCategoria(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 outline-none shadow-sm bg-white text-gray-700 cursor-pointer"
            >
              <option value="">Todas Categorias</option>
              {categoriasUnicas.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="flex gap-3">
            <button 
              onClick={exportarPDF}
              className="bg-white border-2 border-blue-900 text-blue-900 hover:bg-blue-50 font-bold py-2 px-6 rounded-lg shadow-sm transition-all active:scale-95 whitespace-nowrap flex items-center gap-2"
            >
              📄 Exportar Lista
            </button>
            
            {podeEditar && (
              <button 
                onClick={() => setModalCadastroAberto(true)} 
                className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-2 px-6 rounded-lg shadow-md transition-all active:scale-95 whitespace-nowrap flex items-center gap-2"
              >
                <span className="text-xl leading-none">+</span> Novo Produto
              </button>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-blue-900 text-white">
              <tr>
                <th className="p-4 text-center w-20 text-xs uppercase tracking-wider">ID</th>
                <th className="p-4 w-20 text-xs uppercase tracking-wider">Foto</th>
                <th className="p-4 text-xs uppercase tracking-wider">Nome do Produto</th>
                <th className="p-4 text-xs uppercase tracking-wider">Categoria</th>
                <th className="p-4 text-xs uppercase tracking-wider">Fornecedor</th>
                <th className="p-4 text-xs uppercase tracking-wider text-center">Preço</th>
                <th className="p-4 text-center text-xs uppercase tracking-wider">Estoque</th>
                <th className="p-4 text-center text-xs uppercase tracking-wider">Status</th>
                <th className="p-4 text-center text-xs uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody>
              {materiaisExibidos.map((item) => (
                <tr key={item.id} className="border-b hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-mono text-gray-500 text-center">{formatarID(item.id)}</td>
                  <td className="p-4">
                    <img 
                      src={item.imagem || "https://via.placeholder.com/40"} 
                      alt={item.nome} 
                      className="w-10 h-10 rounded-lg object-cover border border-gray-200 shadow-sm"
                    />
                  </td>
                  <td className="p-4 font-bold text-blue-900">{item.nome}</td>
                  <td className="p-4 text-gray-600 font-medium">{item.categoria}</td>
                  <td className="p-4 text-gray-600 font-medium">{item.fornecedor}</td>
                  <td className="p-4 text-center font-bold text-green-700">{formatarMoeda(item.preco || 0)}</td>
                  <td className="p-4 text-center font-black text-lg">{item.quantidade}</td>
                  <td className="p-4 text-center">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight ${item.status === 'Crítico' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex justify-center items-center gap-3">
                      <button 
                        onClick={() => abrirEdicao(item)}
                        title="Editar Produto"
                        className="p-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-600 hover:text-white transition-all shadow-sm hover:scale-110"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>

                      {podeEditar && (
                        <button 
                          onClick={() => abrirExcluir(item)}
                          title="Excluir Produto"
                          className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-600 hover:text-white transition-all shadow-sm hover:scale-110"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL CADASTRAR */}
      <Modal isOpen={modalCadastroAberto} onClose={() => setModalCadastroAberto(false)} titulo="Cadastrar Produto">
        <form onSubmit={handleSalvarNovo} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-bold text-blue-900 mb-1">Imagem do Produto</label>
            <input type="file" accept="image/*" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-blue-50 file:text-blue-700" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Nome do Produto</label>
              <input type="text" required className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-900 outline-none" placeholder="Ex: Bobina de Aço" />
            </div>
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Preço (R$)</label>
              <input type="number" step="0.01" required disabled={!podeEditar} className={`w-full border p-2 rounded focus:ring-2 focus:ring-blue-900 outline-none ${!podeEditar ? 'bg-gray-100 cursor-not-allowed' : ''}`} placeholder="0,00" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Fornecedor</label>
              <select required className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-900 outline-none bg-white">
                <option value="">Selecione...</option>
                {fornecedoresOpcionais.map((f, i) => (
                  <option key={i} value={f}>{f}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Categoria</label>
              <input type="text" required className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-900 outline-none" placeholder="Ex: Bateria" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Qtd. Mínima</label>
              <input type="number" required disabled={!podeEditar} className={`w-full border p-2 rounded focus:ring-2 focus:ring-blue-900 outline-none ${!podeEditar ? 'bg-gray-100 cursor-not-allowed' : ''}`} />
            </div>
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Qtd. Atual</label>
              <input type="number" required className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-900 outline-none text-black" />
            </div>
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Qtd. Máxima</label>
              <input type="number" required disabled={!podeEditar} className={`w-full border p-2 rounded focus:ring-2 focus:ring-blue-900 outline-none ${!podeEditar ? 'bg-gray-100 cursor-not-allowed' : ''}`} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-blue-900 mb-1">Data de Cadastro</label>
            <input type="text" disabled value={dataHoje} className="w-full border p-2 rounded bg-gray-100 text-gray-500" />
          </div>
          <div className="flex justify-end gap-3 mt-4">
            <button type="button" onClick={() => setModalCadastroAberto(false)} className="px-4 py-2 text-gray-600 font-bold hover:bg-gray-100 rounded">Cancelar</button>
            <button type="submit" className="px-4 py-2 bg-blue-900 text-white font-bold rounded hover:bg-blue-800 transition-colors">Salvar Produto</button>
          </div>
        </form>
      </Modal>

      {/* MODAL EDITAR */}
      <Modal isOpen={modalEdicaoAberto} onClose={() => {setModalEdicaoAberto(false); setProdutoParaAcao(null);}} titulo="Editar Produto">
        <form onSubmit={handleSalvarEdicao} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-bold text-blue-900 mb-1">Imagem do Produto (Opcional)</label>
            <input type="file" accept="image/*" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-blue-50 file:text-blue-700" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Nome do Produto</label>
              <input type="text" defaultValue={produtoParaAcao?.nome} required className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-900 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Preço (R$)</label>
              <input type="number" step="0.01" defaultValue={produtoParaAcao?.preco} required disabled={!podeEditar} className={`w-full border p-2 rounded focus:ring-2 focus:ring-blue-900 outline-none ${!podeEditar ? 'bg-gray-100 cursor-not-allowed' : ''}`} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Fornecedor</label>
              <select defaultValue={produtoParaAcao?.fornecedor} required className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-900 outline-none bg-white">
                {fornecedoresOpcionais.map((f, i) => (
                  <option key={i} value={f}>{f}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Categoria</label>
              <input type="text" defaultValue={produtoParaAcao?.categoria} required className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-900 outline-none" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Qtd. Mínima</label>
              <input type="number" defaultValue={produtoParaAcao?.qtdMinima} required disabled={!podeEditar} className={`w-full border p-2 rounded focus:ring-2 focus:ring-blue-900 outline-none ${!podeEditar ? 'bg-gray-100 cursor-not-allowed' : ''}`} />
            </div>
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Qtd. Atual</label>
              <input type="number" defaultValue={produtoParaAcao?.quantidade} required className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-900 outline-none text-black" />
            </div>
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Qtd. Máxima</label>
              <input type="number" defaultValue={produtoParaAcao?.qtdMaxima} required disabled={!podeEditar} className={`w-full border p-2 rounded focus:ring-2 focus:ring-blue-900 outline-none ${!podeEditar ? 'bg-gray-100 cursor-not-allowed' : ''}`} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-1">Data de Cadastro</label>
              <input type="text" disabled value={produtoParaAcao?.dataCriacao} className="w-full border p-2 rounded bg-gray-100 text-gray-500" />
            </div>
            <div>
              <label className="block text-sm font-bold text-orange-600 mb-1">Última Atualização</label>
              <input type="text" disabled value={agora} className="w-full border p-2 rounded bg-orange-50 text-orange-700 font-semibold" />
            </div>
          </div>
          <div className="flex justify-end gap-3 mt-4">
            <button type="button" onClick={() => setModalEdicaoAberto(false)} className="px-4 py-2 text-gray-600 font-bold hover:bg-gray-100 rounded">Cancelar</button>
            <button type="submit" className="px-4 py-2 bg-blue-900 text-white font-bold rounded hover:bg-blue-800 transition-colors">Atualizar Produto</button>
          </div>
        </form>
      </Modal>

      {/* MODAL EXCLUIR */}
      <Modal isOpen={modalExcluirAberto} onClose={() => setModalExcluirAberto(false)} titulo="Excluir Produto">
        <div className="flex flex-col gap-4">
          <p className="text-gray-700 text-lg">
            Tem certeza que deseja excluir o produto <span className="font-bold text-blue-900">{produtoParaAcao?.nome}</span>?
          </p>
          <div className="bg-red-50 p-4 rounded-lg border border-red-200">
            <p className="text-red-700 text-sm italic">
              <strong>Observação:</strong> Fique ciente que ele será excluído permanentemente.
            </p>
          </div>
          <div className="flex justify-end gap-3 mt-4">
            <button type="button" onClick={() => setModalExcluirAberto(false)} className="px-4 py-2 text-gray-600 font-bold hover:bg-gray-100 rounded">Cancelar</button>
            <button onClick={confirmarExclusao} className="px-4 py-2 bg-red-600 text-white font-bold rounded hover:bg-red-700 transition-colors">Sim, Excluir</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}