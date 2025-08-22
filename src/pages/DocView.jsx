import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import DocCard from "../components/DocCard";
import { useParams } from "react-router"
import { useFetchDocURLs } from "../hooks/useFetchDocURLs";
import { Clipboard } from "lucide-react";

const DocView = () => {

    const { docId } = useParams()
    const { data, isLoading } = useFetchDocURLs(docId);
    const url = import.meta.env.VITE_FRONTEND_URL || 'http://localhost:5173' + `/doc-view/${encodeURIComponent(docId)}`;

    const handleCopy = async () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            try {
                await navigator.clipboard.writeText(url);
                window.alert('Link copied to clipboard!');
            } catch (error) {
                fallbackCopy(url);
                console.warn('Link copied to clipboard error', error);
            }
        }
    };

    const fallbackCopy = () => {
        const input = document.createElement('input');
        input.value = url;
        document.body.appendChild(input);
        input.select();
        try {
            document.execCommand('copy');
            window.alert('Link copied (fallback)!');
        } catch (err) {
            window.alert('Failed to copy' + err);
        }
        document.body.removeChild(input);
    };

    return (

        <div className="relative w-full h-screen bg-slate-950 overflow-hidden cursor-pointer">
            <>
                <button onClick={() => handleCopy()} className="absolute top-8 right-8 text-slate-200 bg-slate-100/5 p-2 rounded-full shadow-2xs border border-slate-50/20 hover:text-green-700 z-20 cursor-pointer"><Clipboard /></button>

                <Canvas camera={{ position: [0, 0, 6], fov: 80 }} >
                    <OrbitControls
                        enableDamping
                        dampingFactor={0.05}
                        enableZoom={true}
                        minDistance={3}
                        maxDistance={10}
                    />
                    {!isLoading && <DocCard docURLs={data?.docURLs} />}
                    <directionalLight position={[5, 5, 5]} intensity={1} />
                </Canvas>
            </>

        </div>

    )
}

export default DocView