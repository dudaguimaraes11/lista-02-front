import { useState } from 'react'; 

export default function Disjuntor() {
    const [ligado, setLigado] = useState(false); 

    function alterarDisjuntor() {
        setLigado(!ligado); 
    }
    return (
        <div> 
            <p> {ligado ? "Sistema ON" : "Sistema OFF"} </p>
            <button onClick={alterarDisjuntor}>Ligar/Desligar</button>
        </div>
    );
}