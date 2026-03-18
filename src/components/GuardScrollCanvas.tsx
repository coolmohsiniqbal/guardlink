"use client";

import React, { useEffect, useRef, useState } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";

interface GuardScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    imageFolderPath: string;
}

export default function GuardScrollCanvas({
    scrollYProgress,
    totalFrames,
    imageFolderPath,
}: GuardScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(0);

    // Preload images
    useEffect(() => {
        let loadedCount = 0;
        const allImages = new Array<HTMLImageElement>(totalFrames);

        const loadFrame = (index: number): Promise<HTMLImageElement> => {
            return new Promise<HTMLImageElement>((resolve) => {
                const img = new window.Image();
                const frameNum = (index + 1).toString().padStart(3, "0");
                img.src = `${imageFolderPath}${frameNum}.webp`;
                img.onload = () => {
                    loadedCount++;
                    setImagesLoaded(loadedCount);
                    resolve(img);
                };
                img.onerror = () => {
                    loadedCount++;
                    setImagesLoaded(loadedCount);
                    resolve(img);
                };
            });
        };

        const preloadAll = async () => {
            // Phase 1: load first 30 frames immediately so canvas can paint fast
            const PRIORITY_COUNT = Math.min(30, totalFrames);
            const priorityPromises = [];
            for (let i = 0; i < PRIORITY_COUNT; i++) {
                priorityPromises.push(loadFrame(i));
            }
            const priorityFrames = await Promise.all(priorityPromises);
            for (let i = 0; i < PRIORITY_COUNT; i++) {
                allImages[i] = priorityFrames[i];
            }
            // Make the first batch available immediately for rendering
            setImages([...allImages]);

            // Phase 2: load remaining frames in background
            const remainingPromises = [];
            for (let i = PRIORITY_COUNT; i < totalFrames; i++) {
                remainingPromises.push(
                    loadFrame(i).then((img) => {
                        allImages[i] = img;
                    })
                );
            }
            await Promise.all(remainingPromises);
            setImages([...allImages]);
        };

        preloadAll();
    }, [totalFrames, imageFolderPath]);

    // Draw frame logic
    const drawFrame = (frameIndex: number) => {
        if (!canvasRef.current || images.length === 0) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();

        if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            ctx.scale(dpr, dpr);
        }

        const img = images[frameIndex];
        if (!img || !img.complete || img.naturalWidth === 0) return;

        const canvasAspectRatio = rect.width / rect.height;
        const imgAspectRatio = img.width / img.height;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasAspectRatio > imgAspectRatio) {
            drawWidth = rect.width;
            drawHeight = rect.width / imgAspectRatio;
            offsetX = 0;
            offsetY = (rect.height - drawHeight) / 2;
        } else {
            drawHeight = rect.height;
            drawWidth = rect.height * imgAspectRatio;
            offsetX = (rect.width - drawWidth) / 2;
            offsetY = 0;
        }

        ctx.clearRect(0, 0, rect.width, rect.height);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Sync with scroll
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (images.length === 0) return;
        const rawFrame = latest * (totalFrames - 1);
        const frameIndex = Math.min(totalFrames - 1, Math.max(0, Math.floor(rawFrame)));
        requestAnimationFrame(() => {
            drawFrame(frameIndex);
        });
    });

    // Initial draw once images load
    useEffect(() => {
        if (images.length > 0) {
            drawFrame(0);
        }
    }, [images]);

    // Handle window resize
    useEffect(() => {
        const handleResize = () => {
            if (images.length === 0) return;
            const currentProgress = scrollYProgress.get();
            const rawFrame = currentProgress * (totalFrames - 1);
            const frameIndex = Math.min(totalFrames - 1, Math.max(0, Math.floor(rawFrame)));
            requestAnimationFrame(() => {
                drawFrame(frameIndex);
            });
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [images, scrollYProgress, totalFrames]);

    return (
        <div className="absolute inset-0 w-full h-full bg-base z-0">
            <canvas
                ref={canvasRef}
                aria-hidden="true"
                className="w-full h-full block"
            />

            {/* Loading State */}
            {imagesLoaded < totalFrames && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-base text-steel z-50">
                    <div className="w-12 h-12 border-4 border-green-bright/30 border-t-green-bright rounded-full animate-spin mb-4" />
                    <p className="font-mono text-sm tracking-widest uppercase text-green-bright">
                        Loading Sequence {Math.round((imagesLoaded / totalFrames) * 100)}%
                    </p>
                </div>
            )}
        </div>
    );
}
