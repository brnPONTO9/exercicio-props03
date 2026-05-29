import CardSimples from './CardSimples.jsx';
import Status from './Status.jsx';
import Titulo from './Titulo.jsx';

function Dashboard() {
  return (
    <div className="dashboard">
      <Titulo texto="Dashboard" />
      <Status mensagem="Online" />
      <div className="dashboard-grid">
        <CardSimples titulo="Usuários" descricao="150 ativos" />
        <CardSimples titulo="Vendas" descricao="32 hoje" />
      </div>
    </div>
  );
}

export default Dashboard;
