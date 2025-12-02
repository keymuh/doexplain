import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, interpolate, Img, Audio } from "remotion";

// ... imports remain same

export const DocumentaryComposition = ({ deck, audioUrl }: { deck: any, audioUrl?: string }) => {
    // ... (same as before)
    const { fps } = useVideoConfig();
    const frame = useCurrentFrame();

    if (!deck || !deck.slides) {
        return (
            <AbsoluteFill className="bg-black flex items-center justify-center">
                <h1 className="text-white text-4xl font-bold">Generating...</h1>
            </AbsoluteFill>
        );
    }

    const slideDurationInSeconds = deck.slides.length > 30 ? 6 : 5;
    const slideDurationInFrames = slideDurationInSeconds * fps;

    return (
        <AbsoluteFill className="bg-black">
            {deck.slides.map((slide: any, index: number) => {
                const from = index * slideDurationInFrames;

                return (
                    <Sequence key={index} from={from} durationInFrames={slideDurationInFrames}>
                        <Slide slide={slide} />
                    </Sequence>
                );
            })}
            {audioUrl && <Audio src={audioUrl} />}
        </AbsoluteFill>
    );
};

const Slide = ({ slide }: { slide: any }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Animations
    const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
    const scale = interpolate(frame, [0, 5 * fps], [1, 1.1]); // Ken Burns effect
    const textY = interpolate(frame, [0, 30], [20, 0], { extrapolateRight: "clamp" });

    // --- NEW SLIDE TYPES ---

    // 1. STAT SLIDE (Big Number)
    if (slide.type === 'stat') {
        const statValue = slide.statistics?.[0]?.value || "50%";
        const statLabel = slide.statistics?.[0]?.label || slide.title;

        return (
            <AbsoluteFill className="bg-slate-900 flex items-center justify-center overflow-hidden">
                {/* Background Texture */}
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

                <div className="relative z-10 text-center p-12 flex flex-col items-center" style={{ opacity, transform: `translateY(${textY}px)` }}>
                    <div className="text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 mb-4 tracking-tighter drop-shadow-2xl">
                        {statValue}
                    </div>
                    <h2 className="text-4xl font-bold text-white uppercase tracking-widest mb-8 border-b-4 border-blue-500 pb-2">
                        {statLabel}
                    </h2>
                    <p className="text-2xl text-gray-300 max-w-4xl font-light leading-relaxed">
                        {slide.content}
                    </p>
                </div>
            </AbsoluteFill>
        );
    }

    // 2. QUOTE SLIDE
    if (slide.type === 'quote') {
        return (
            <AbsoluteFill className="bg-black flex items-center justify-center p-20">
                {slide.imageUrl && (
                    <AbsoluteFill>
                        <Img
                            src={slide.imageUrl}
                            className="w-full h-full object-cover opacity-30 blur-sm grayscale"
                            style={{ transform: `scale(${scale})` }}
                        />
                    </AbsoluteFill>
                )}
                <div className="relative z-10 max-w-5xl text-center" style={{ opacity }}>
                    <span className="text-8xl text-blue-500 font-serif absolute -top-16 -left-10 opacity-50">“</span>
                    <h2 className="text-5xl md:text-6xl font-serif italic text-white mb-8 leading-tight">
                        {slide.content}
                    </h2>
                    <div className="flex items-center justify-center gap-4 mt-8">
                        <div className="h-1 w-20 bg-blue-500"></div>
                        <p className="text-2xl font-bold text-gray-300 uppercase tracking-widest">
                            {slide.title}
                        </p>
                        <div className="h-1 w-20 bg-blue-500"></div>
                    </div>
                </div>
            </AbsoluteFill>
        );
    }

    // 3. MAP / INFOGRAPHIC SLIDE (Split Layout - Light)
    if (slide.type === 'infographic' || slide.type === 'map') {
        return (
            <AbsoluteFill className="bg-white flex flex-col">
                {/* Top Section: Image (80% height) */}
                <div className="flex-1 relative overflow-hidden p-8 flex items-center justify-center bg-slate-50">
                    {slide.imageUrl && (
                        <Img
                            src={slide.imageUrl}
                            className="w-full h-full object-contain drop-shadow-xl"
                            style={{ transform: `scale(${scale})` }}
                        />
                    )}
                </div>

                {/* Bottom Section: Text */}
                <div className="h-48 bg-white border-t border-gray-200 p-8 flex flex-col justify-center text-center z-10 relative shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
                    <h2 className="text-3xl font-bold text-slate-900 mb-2 leading-tight uppercase tracking-tight">{slide.title}</h2>
                    <p className="text-slate-600 text-xl font-medium leading-snug max-w-4xl mx-auto">{slide.content}</p>
                </div>
            </AbsoluteFill>
        );
    }

    // 4. SPLIT DARK (User Requested Style)
    // Left: Text (Black BG), Right: Image
    if (slide.type === 'split-dark') {
        return (
            <AbsoluteFill className="bg-black flex flex-row">
                {/* Left: Text Section */}
                <div className="w-1/2 h-full flex flex-col justify-center p-12 z-10 relative">
                    <h2 className="text-6xl md:text-7xl font-black text-yellow-400 mb-4 leading-none tracking-tighter uppercase">
                        {slide.title}
                    </h2>
                    <div className="h-2 w-24 bg-white mb-6"></div>
                    <p className="text-3xl md:text-4xl text-white font-bold leading-tight uppercase">
                        {slide.content}
                    </p>
                </div>

                {/* Right: Image Section */}
                <div className="w-1/2 h-full relative overflow-hidden">
                    {slide.imageUrl && (
                        <Img
                            src={slide.imageUrl}
                            className="w-full h-full object-cover"
                            style={{ transform: `scale(${scale})` }}
                        />
                    )}
                    {/* Subtle gradient to blend edge */}
                    <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black to-transparent" />
                </div>
            </AbsoluteFill>
        );
    }

    // 5. TITLE SLIDE
    if (slide.type === 'title') {
        return (
            <AbsoluteFill className="flex items-center justify-center overflow-hidden">
                {slide.imageUrl && (
                    <AbsoluteFill>
                        <Img
                            src={slide.imageUrl}
                            className="w-full h-full object-cover blur-sm brightness-50"
                            style={{ transform: `scale(${scale})` }}
                        />
                    </AbsoluteFill>
                )}
                <div className="relative z-10 p-12 text-center border-4 border-white/20 backdrop-blur-sm bg-black/30" style={{ opacity, transform: `translateY(${textY}px)` }}>
                    <h2 className="text-7xl md:text-9xl font-black text-white mb-4 tracking-tighter drop-shadow-2xl uppercase">
                        {slide.title}
                    </h2>
                    <div className="h-2 w-32 bg-blue-500 mx-auto mb-6"></div>
                    <p className="text-3xl text-gray-200 font-light tracking-widest uppercase">
                        {slide.content}
                    </p>
                </div>
            </AbsoluteFill>
        );
    }

    // 5. DEFAULT / PHOTO LAYOUT
    return (
        <AbsoluteFill className="flex flex-col justify-end overflow-hidden">
            {/* Background Image */}
            {slide.imageUrl ? (
                <AbsoluteFill>
                    <Img
                        src={slide.imageUrl}
                        className="w-full h-full object-cover"
                        style={{ transform: `scale(${scale})` }}
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/80 to-transparent" />
                </AbsoluteFill>
            ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black" />
            )}

            {/* Content */}
            <div className="relative z-10 w-full p-12 pb-16 text-left max-w-5xl mx-auto" style={{ opacity, transform: `translateY(${textY}px)` }}>
                <div className="flex items-center gap-4 mb-4">
                    <div className="h-12 w-2 bg-blue-500"></div>
                    <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight leading-none drop-shadow-lg">
                        {slide.title}
                    </h2>
                </div>
                <div className="text-2xl md:text-3xl text-gray-200 font-medium leading-relaxed drop-shadow-md pl-6 border-l border-white/20">
                    {slide.content}
                </div>
            </div>
        </AbsoluteFill>
    );
};
