"use client";

import React, { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  z: number;
  speed: number;
  targetSpeed: number;
};

const STAR_COUNT = 2000;
const STAR_BASE_SPEED = 1.5;
const TOP_ANGLE = 6;
const SIDE_ANGLE = 4;

const lerp = (start: number, end: number, t: number): number => start + (end - start) * t;

const createStar = (width: number, height: number, targetSpeed: number): Star => ({
  x: Math.random() * width,
  y: Math.random() * height,
  z: Math.random() * width,
  speed: 0.5,
  targetSpeed: 0.5 + Math.random() * targetSpeed,
});

export default function Background() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const starCanvas = canvasRef.current;
    if (!starCanvas) return;

    const ctx = starCanvas.getContext("2d");
    if (!ctx) return;

    const stars: Star[] = [];

    const resizeCanvas = () => {
      starCanvas.width = window.innerWidth;
      starCanvas.height = window.innerHeight;
    };

    resizeCanvas();

    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push(createStar(starCanvas.width, starCanvas.height, STAR_BASE_SPEED));
    }

    let frameId = 0;

    const animateStars = () => {
      ctx.fillStyle = "black";
      ctx.fillRect(0, 0, starCanvas.width, starCanvas.height);

      ctx.fillStyle = "white";

      for (const star of stars) {
        star.speed = lerp(star.speed, star.targetSpeed, 0.1);
        star.z -= star.speed;

        if (star.z <= 0) {
          star.x = Math.random() * starCanvas.width;
          star.y = Math.random() * starCanvas.height;
          star.z = starCanvas.width;
        }

        const sx =
          (star.x - starCanvas.width / 2) * (starCanvas.width / star.z) +
          starCanvas.width / SIDE_ANGLE;
        const sy =
          (star.y - starCanvas.height / 2) * (starCanvas.width / star.z) +
          starCanvas.height / TOP_ANGLE;
        const radius = Math.max(0.5, 2 - (star.z / starCanvas.width) * 2);

        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      frameId = requestAnimationFrame(animateStars);
    };

    animateStars();

    const handleResize = () => {
      resizeCanvas();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <canvas ref={canvasRef} className="fixed top-0 inset-0 w-full h-full -z-10 pointer-events-none" />
  );
}
