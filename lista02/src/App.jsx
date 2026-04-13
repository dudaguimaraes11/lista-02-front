import BotaoVerde from './components/exercicio1';
import CabecalhoLoja from './components/exercicio2';
import BotaoPolivalente from './components/exercicio3';
import CrachaVisitante from './components/exercicio4';
import Alerta from './components/exercicio5';
import ContadorLikes from './components/exercicio6';
import Disjuntor from './components/exercicio7'; 
import CampoDigitacao from './components/exercicio8';
import AcessoBancario  from './components/exercicio9';
import SenhaSecreta from './components/exercicio10';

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
      <CrachaVisitante nome="Duda" acesso="Visitante" />

        <hr />
      <Alerta mensagem="Bem-vinda, Duda!" corAlerta="green" />

      <hr />
      <ContadorLikes />

      <hr />
      <Disjuntor />

      <hr /> 
      <CampoDigitacao />

      <hr /> 
      <AcessoBancario />

      <hr />
      <SenhaSecreta />

    </div>
  );
}
