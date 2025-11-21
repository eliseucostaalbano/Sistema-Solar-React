import { Canvas } from "@react-three/fiber";
import Sol from "./Components/Sol";
import { useState } from "react";
import Planeta from "./Components/Planeta";
import { Stars, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import AnimaçãoController from "./Components/AnimaçãoController";
import SaturnoGrupo from "./Components/saturnoGrupo.jsx";
import InfoPainel from "./Components/InfoPainel.jsx";

function App() {
  const [tempo, setTempo] = useState(0);
  const [estaPausado, setEstaPausado] = useState(false);
  const [selected, setSelected] = useState(null);

  const planetas = [
    { name: "Mercurio", radius: 0.25, distancia: 3, velo: 2.0 },
    { name: "Venus", radius: 0.45, distancia: 4.5, velo: 1.6 },
    { name: "Terra", radius: 0.5, distancia: 6, velo: 1.0 },
    { name: "Marte", radius: 0.35, distancia: 8, velo: 0.8 },
    { name: "Jupiter", radius: 1.2, distancia: 12, velo: 0.4 },
    { name: "Urano", radius: 0.7, distancia: 20, velo: 0.2 },
    { name: "Netuno", radius: 0.7, distancia: 24, velo: 0.15 },
  ];

  return (
    <>
      <button
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          zIndex: 100,
          padding: "12px 20px",
          fontSize: "20px",
          background: estaPausado ? "#27ae60" : "#e74c3c",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
        onClick={() => setEstaPausado((p) => !p)}
      >
        {estaPausado ? "Resume" : "Pausa"}
      </button>
      <Canvas>
        <AnimaçãoController estaPausado={estaPausado} setTempo={setTempo} />
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} />
        <Sol />
        {planetas.map((planeta) => (
          <Planeta
            key={planeta.name}
            nome={planeta.name}
            radius={planeta.radius}
            distancia={planeta.distancia}
            velo={planeta.velo}
            tempo={tempo}
            estaPausado={estaPausado}
            onSelect={setSelected}
          />
        ))}
        <SaturnoGrupo onSelect={setSelected} tempo={tempo} estaPausado={estaPausado} />

        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade/>

        <OrbitControls enablePan={true} enableRotate={true} enableZoom={true} panSpeed={2.5}
          rotateSpeed={1.0} zoomSpeed={1.0} minDistance={2} maxDistance={1000}
          autoRotate={!estaPausado}autoRotateSpeed={0.4}
          mouseButtons={{
            LEFT: THREE.MOUSE.ROTATE,
            MIDDLE: THREE.MOUSE.DOLLY,
            RIGHT: THREE.MOUSE.PAN,
          }}
        />

      </Canvas>
     {selected && (<InfoPainel planeta={selected} estaFechado={() => setSelected(null)} />)}
    </>
  );
}

export default App;
