import { useState, useEffect, useRef, useCallback } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

const BackgroundMusic = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const hasTriedPlay = useRef(false);

    // Using a royalty-free romantic track URL
    const musicUrl = "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3";

    const tryPlay = useCallback(() => {
        if (audioRef.current && !hasTriedPlay.current) {
            hasTriedPlay.current = true;
            console.log("Attempting to play music...");

            audioRef.current.play()
                .then(() => {
                    setIsPlaying(true);
                    console.log("✓ Music started playing!");
                })
                .catch(e => {
                    console.log("✗ Play failed:", e.message);
                    hasTriedPlay.current = false; // Allow retry on next interaction
                });
        }
    }, []);

    // Set up audio element
    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = 0.4;
        }
    }, []);

    // All interaction listeners - including wheel event for scroll
    useEffect(() => {
        const handleInteraction = () => {
            if (!isPlaying) {
                tryPlay();
            }
        };

        // Wheel event fires immediately when user scrolls (even before page actually scrolls)
        const handleWheel = (e: WheelEvent) => {
            if (!isPlaying) {
                console.log("Wheel detected, trying to play...");
                tryPlay();
            }
        };

        // Add all possible interaction listeners
        window.addEventListener('wheel', handleWheel, { passive: true });
        window.addEventListener('scroll', handleInteraction, { passive: true });
        window.addEventListener('click', handleInteraction);
        window.addEventListener('keydown', handleInteraction);
        window.addEventListener('touchstart', handleInteraction, { passive: true });
        window.addEventListener('touchmove', handleInteraction, { passive: true });
        window.addEventListener('mousemove', handleInteraction, { once: true }); // First mouse move

        return () => {
            window.removeEventListener('wheel', handleWheel);
            window.removeEventListener('scroll', handleInteraction);
            window.removeEventListener('click', handleInteraction);
            window.removeEventListener('keydown', handleInteraction);
            window.removeEventListener('touchstart', handleInteraction);
            window.removeEventListener('touchmove', handleInteraction);
            window.removeEventListener('mousemove', handleInteraction);
        };
    }, [tryPlay, isPlaying]);

    const toggleMute = () => {
        if (audioRef.current) {
            audioRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    const handleButtonClick = () => {
        if (!isPlaying && audioRef.current) {
            // Start playing
            audioRef.current.play()
                .then(() => {
                    setIsPlaying(true);
                    hasTriedPlay.current = true;
                })
                .catch(e => console.log("Play failed:", e));
        } else {
            // Toggle mute
            toggleMute();
        }
    };

    return (
        <div className="fixed top-4 right-4 z-50">
            <audio
                ref={audioRef}
                src={musicUrl}
                loop
                preload="auto"
            />
            <Button
                variant="secondary"
                size="icon"
                className="rounded-full shadow-lg bg-white/80 backdrop-blur-sm hover:bg-white border border-rose-200 text-rose-600 transition-all hover:scale-110"
                onClick={handleButtonClick}
                title={isPlaying ? (isMuted ? "Unmute" : "Mute") : "Play Music"}
            >
                {isMuted || !isPlaying ? (
                    <VolumeX className="h-5 w-5" />
                ) : (
                    <Volume2 className="h-5 w-5" />
                )}
            </Button>
        </div>
    );
};

export default BackgroundMusic;
