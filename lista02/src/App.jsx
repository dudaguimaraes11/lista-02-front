import BotaoVerde from './components/exercicio1';
import CabecalhoLoja from './components/exercicio2';
import BotaoPolivalente from './components/exercicio3';
import CrachaVisitante from './components/exercicio4';

export default function App() {
  return (
    <div>
      <CabecalhoLoja /> 

        <hr />
      <BotaoPolivalente textoBotao="Cadastro" />
      <BotaoPolivalente textoBotao="Login"/>
      <BotaoPolivalente textoBotao="Recuperação" />

        <hr />
      <BotaoVerde />

        <hr />
      <CrachaVisitante nome="Maria" acesso="Visitante" />

    </div>
  );
}

