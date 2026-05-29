import Alerta from './components/Alerta.jsx';
import BotaoCustomizado from './components/BotaoCustomizado.jsx';
import Card from './components/Card.jsx';
import Dashboard from './components/Dashboard.jsx';
import Formulario from './components/Formulario.jsx';
import ListaFiltrada from './components/ListaFiltrada.jsx';
import ListaProdutos from './components/ListaProdutos.jsx';
import Modal from './components/Modal.jsx';
import PaginaDinamica from './components/PaginaDinamica.jsx';
import TabelaGenerica from './components/TabelaGenerica.jsx';

const produtos = [
  {
    nome: 'Notebook',
    preco: '3.499,90',
    descricao: 'Ideal para estudos, React e projetos front-end.',
  },
  {
    nome: 'Mouse sem fio',
    preco: '89,90',
    descricao: 'Controle preciso para trabalhar com conforto.',
  },
  {
    nome: 'Headset',
    preco: '159,90',
    descricao: 'Áudio limpo para aulas, reuniões e programação.',
  },
];

const colunas = ['Produto', 'Categoria', 'Estoque'];
const dados = [
  ['Notebook', 'Eletrônicos', '12'],
  ['Mouse', 'Acessórios', '35'],
  ['Headset', 'Acessórios', '18'],
];

const camposFormulario = ['Nome completo', 'E-mail', 'Telefone'];
const tecnologias = ['React', 'JavaScript', 'CSS', 'Props', 'Componentes'];

function App() {
  return (
    <main className="pagina">
      <section className="hero">
        <span className="etiqueta">Exercícios 21 ao 30</span>
        <h1>Props avançadas em React</h1>
        <p>
          Componentes com children, listas dinâmicas, estilos via props, tabela
          genérica, modal, dashboard, formulário e página montada por dados.
        </p>
      </section>

      <section className="grade" aria-label="Componentes do terceiro exercício">
        <article className="cartao">
          <span className="numero">21</span>
          <Card>
            <h2>Card com children</h2>
            <p>Este conteúdo foi enviado entre as tags do componente Card.</p>
          </Card>
        </article>

        <article className="cartao lista-produtos-card">
          <span className="numero">22</span>
          <h2>Lista de Produtos</h2>
          <ListaProdutos produtos={produtos} />
        </article>

        <article className="cartao">
          <span className="numero">23</span>
          <h2>Botão Customizado</h2>
          <BotaoCustomizado texto="Salvar dados" cor="#0f766e" tamanho="17px" />
        </article>

        <article className="cartao">
          <span className="numero">24</span>
          <h2>Alertas</h2>
          <div className="alertas">
            <Alerta tipo="sucesso" mensagem="Operação realizada com sucesso." />
            <Alerta tipo="aviso" mensagem="Confira os campos obrigatórios." />
            <Alerta tipo="erro" mensagem="Não foi possível concluir." />
          </div>
        </article>

        <article className="cartao tabela-card">
          <span className="numero">25</span>
          <h2>Tabela Genérica</h2>
          <TabelaGenerica colunas={colunas} dados={dados} />
        </article>

        <article className="cartao">
          <span className="numero">26</span>
          <Modal
            titulo="Modal reutilizável"
            conteudo="O conteúdo do modal vem por props."
            rodape="Rodapé do modal"
          />
        </article>

        <article className="cartao dashboard-card">
          <span className="numero">27</span>
          <Dashboard />
        </article>

        <article className="cartao">
          <span className="numero">28</span>
          <Formulario titulo="Cadastro rápido" campos={camposFormulario} />
        </article>

        <article className="cartao">
          <span className="numero">29</span>
          <h2>Lista Filtrada</h2>
          <ListaFiltrada itens={tecnologias} filtro="React" />
        </article>

        <article className="cartao pagina-dinamica-card">
          <span className="numero">30</span>
          <PaginaDinamica
            titulo="Página Dinâmica"
            conteudo="Título, conteúdo e rodapé foram recebidos por props."
            rodape="Fim da página dinâmica"
          />
        </article>
      </section>
    </main>
  );
}

export default App;
