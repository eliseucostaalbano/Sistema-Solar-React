const InfoPainel = ({planeta, estaFechado}) => {
      const info = {
    Mercurio:
      "Mercurio é o planeta mais próximo do Sol e tem temperaturas extremas.",
    Venus:
      "Venus tem uma atmosfera densa que retém o calor, tornando-o o planeta mais quente.",
    Terra: "Nosso planeta natal com vida e água líquida.",
    Marte: "O planeta vermelho com desertos empoeirados e possíveis sinais de água antiga.",
    Jupiter:
      "Um gigante gasoso, o maior do Sistema Solar, famoso pela Grande Mancha Vermelha.",
    Saturno: "Conhecido por seus belos anéis feitos de partículas de gelo e rocha.",
    Urano: "Gira de lado e tem uma cor azul-esverdeada pálida.",
    Netuno: "Planeta mais distante do Sol com ventos fortes e tempestades.",
  };
  return (
    <div  style={{
    position: "absolute",
    bottom: 30,
    left: 30,
    padding: "15px 20px",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    color: "white",
    borderRadius: "10px",
    maxWidth: "300px",
    fontSize: "16px",
    lineHeight: "1.5",
    zIndex: 999999, // muito alto
    pointerEvents: "auto", // garante interação
  }}
    ><h2 style={{ margin: "0 0 8px 0", color: "#ffcc00" }}>{planeta}</h2>
      <p style={{ margin: "0 0 12px 0" }}>{info[planeta]}</p>
      <button
        onClick={estaFechado}
        style={{
          background: "#ffcc00",
          border: "none",
          color: "#000",
          padding: "8px 12px",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >Fechar
      </button>
    </div>
  )
}

export default InfoPainel