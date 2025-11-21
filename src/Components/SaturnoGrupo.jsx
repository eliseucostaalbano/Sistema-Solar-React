import { useFrame, useLoader } from "@react-three/fiber";
import { useRef } from "react";
import { TextureLoader } from "three";

const SaturnoGrupo = ({ onSelect, tempo, estaPausado }) => {
  const saturnoTextura = useLoader(TextureLoader, "/textures/saturno.jpg");
  const anelTextura = useLoader(TextureLoader, "/textures/saturno_anel.png");
  const grupoRef = useRef();

    useFrame((state, delta) => {
    if (estaPausado) return;const angulo = tempo * 0.3;
    grupoRef.current.position.x = Math.cos(angulo) * 16;
    grupoRef.current.position.z = Math.sin(angulo) * 16;
    grupoRef.current.rotation.y += delta * 0.8;
  });

  return (
    <group ref={grupoRef}>
      <mesh onClick={(e) => {
          e.stopPropagation();
          onSelect("Saturno");
        }} >
        <sphereGeometry args={[1.0, 32, 32]} />
        <meshStandardMaterial map={saturnoTextura} />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.2, 2.0, 64]} />
        <meshStandardMaterial map={anelTextura} side={2} transparent={true} />
      </mesh>
    </group>
  )
}

export default SaturnoGrupo