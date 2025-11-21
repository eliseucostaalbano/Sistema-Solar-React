import { useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";

const Sol = () => {
    const solTextura = useLoader(TextureLoader, "/textures/sol.jpg");
  return (
    <mesh>
    <sphereGeometry args={[1.4, 32, 32]} />
    <meshBasicMaterial map={solTextura} />
 </mesh>
  )
}

export default Sol