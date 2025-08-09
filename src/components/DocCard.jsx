import { useLoader } from "@react-three/fiber"
import * as THREE from 'three'

const DocCard = ({ docURLs }) => {
    const [frontTexture, backTexture] = useLoader(THREE.TextureLoader, docURLs )

    return (
        <>
            {/* Front side */}
            <mesh >
                <planeGeometry args={[5, 3]} />
                <meshBasicMaterial map={frontTexture} side={THREE.FrontSide}  />
            </mesh>

            {/* Back side (flipped) */}
            <mesh rotation={[0, Math.PI, 0]}>
                <planeGeometry args={[5, 3]} scale={3} />
                <meshBasicMaterial map={backTexture} side={THREE.FrontSide} />
            </mesh>
        </>
    )
}

export default DocCard
