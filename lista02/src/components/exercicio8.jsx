import { useState } from 'react';

export default function CampoDigitacao() {
    const [termo, setTermo] = useState(""); 

    function atualizarTermo(event) {
        setTermo(event.target.value); 
    }
    return (
        <div>
            <h1>{termo}</h1>
            <input type="text" value={termo} onChange={atualizarTermo} />
        </div>
    ); 
}