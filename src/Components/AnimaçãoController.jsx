import { useFrame } from "@react-three/fiber";

const AnimaçãoController = ({ estaPausado, setTempo }) => {
    useFrame((state, delta) => {
    if (!estaPausado) {
      setTempo((tempo) => tempo + delta);
    }
  });
  
  return null;
}

export default AnimaçãoController