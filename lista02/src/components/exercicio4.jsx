export default function CrachaVisitante({ nome, acesso }) {
    return (
        <div style={{ border: "1px solid black", padding: "20px", width: "200px", textAlign: "center" }}>
            <h2>{nome}</h2>
            <p>Nível de acesso:{acesso}</p>
        </div>
    ); 
}