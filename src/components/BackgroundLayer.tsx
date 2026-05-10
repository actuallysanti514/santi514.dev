export default function BackgroundLayer() {
    return (
        <div className="fixed inset-0 -z-50 overflow-hidden bg-[#050505]">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/20 blur-[120px] animate-pulse-slow"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-900/20 blur-[120px] animate-pulse-slow [animation-delay:2s]"></div>
            <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-indigo-900/10 blur-[100px] animate-pulse-slow [animation-delay:4s]"></div>

            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
                    backgroundSize: "40px 40px"
                }}
            ></div>
        </div>
    );
}
