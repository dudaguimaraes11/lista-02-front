export default function AvisoSistema({ mensagem, corAlerta }) {
    const estiloAlerta = {
        color: corAlerta,
        fontWeight: 'bold',
        padding: '10px', 
        border: '2px solid' + corAlerta,
        borderRadius: '5px',
        margin: '10px 0',
    };
    return (
        <div style={estiloAlerta}>
            {mensagem}
        </div>
        )
    }; 


