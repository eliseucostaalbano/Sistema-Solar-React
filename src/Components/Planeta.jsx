import { useFrame, useLoader } from "@react-three/fiber";
import  { useRef } from "react";
import { TextureLoader } from "three";

const Planeta = ({ nome, radius, distancia, velo, tempo, estaPausado, onSelect}) => {
   const textura = useLoader(TextureLoader, `/textures/${nome.toLowerCase()}.jpg`);
   const meshRef = useRef();
 
  useFrame((state, delta) => {
    if (estaPausado) return 
     
    meshRef.current.rotation.y += delta * 0.8;
    const angulo = tempo * velo;
    meshRef.current.position.x = Math.cos(angulo) * distancia;
    meshRef.current.position.z = Math.sin(angulo) * distancia;
})


  return (
   <mesh onClick={() => onSelect(nome)}
 ref={meshRef} position={[distancia, 0, 0]}>
     <sphereGeometry args={[radius, 32, 32]} />
      <meshStandardMaterial map={textura} />
   </mesh>
  )
}

export default Planeta