"use client";

import { Player } from "@remotion/player";
import { DocumentaryComposition } from "./DocumentaryComposition";

export const VideoPlayer = ({ deck, audioUrl }: { deck: any, audioUrl?: string }) => {
    const slideDurationInSeconds = deck?.slides?.length > 30 ? 6 : 5;
    const durationInFrames = Math.max(
        deck?.slides?.length ? deck.slides.length * slideDurationInSeconds * 30 : 0,
        30 * 5 // Minimum 5 seconds
    );

    return (
        <div className="w-full aspect-video rounded-xl overflow-hidden shadow-2xl border border-border bg-black">
            <Player
                component={DocumentaryComposition}
                inputProps={{ deck, audioUrl }}
                durationInFrames={durationInFrames}
                compositionWidth={1920}
                compositionHeight={1080}
                fps={30}
                style={{
                    width: "100%",
                    height: "100%",
                }}
                controls
            />
        </div>
    );
};
