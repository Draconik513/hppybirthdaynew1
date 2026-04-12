import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";

export default function BirthdayParticles() {
  const canvasRef = useRef(null);
  const bgCanvasRef = useRef(null);
  const navigate = useNavigate();

  function responsiveFontSize(base, min, max) {
    const vw = window.innerWidth;
    const scale = vw / 1440;
    return Math.max(min, Math.min(max, Math.floor(base * scale)));
  }

  const texts = [
    { text: "3", font: `700 ${responsiveFontSize(200, 100, 240)}px sans-serif`, color: "#ffffff" },
    { text: "2", font: `700 ${responsiveFontSize(200, 100, 240)}px sans-serif`, color: "#ffffff" },
    { text: "1", font: `700 ${responsiveFontSize(200, 100, 240)}px sans-serif`, color: "#ffffff" },
    { text: "HAPPY", font: `700 ${responsiveFontSize(140, 70, 180)}px sans-serif`, color: "#ffffff" },
    { text: "BIRTHDAY TO❤️", font: `700 ${responsiveFontSize(140, 60, 180)}px sans-serif`, color: "#ffffff" },
    { text: "YOU🫵", font: `700 ${responsiveFontSize(140, 70, 180)}px sans-serif`, color: "#ffffff" },
    { text: "SYAHRONI REYHAN ALDYCK", font: `700 ${responsiveFontSize(100, 45, 130)}px sans-serif`, color: "#ffffff", lines: ["SYAHRONI", "REYHAN ALDYCK"] },
  ];

  function hexToRgb(hex) {
    hex = hex.replace("#", "");
    if (hex.length === 3) hex = hex.split("").map(c => c + c).join("");
    const bigint = parseInt(hex, 16);
    return `${(bigint >> 16) & 255}, ${(bigint >> 8) & 255}, ${bigint & 255}`;
  }

  // BACKGROUND MATRIX EFFECT — NO CHANGE
  useEffect(() => {
    const canvas = bgCanvasRef.current;
    const ctx = canvas.getContext("2d");
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    const fontSize = Math.max(18, Math.floor(Math.min(w, h) / 40));
    const colorA = "#ff8dc0ff";
    const colorB = "#fd1589ff";
    ctx.textBaseline = "top";
    ctx.font = `bold ${fontSize}px monospace`;

    let columns = Math.floor(w / fontSize) || 1;
    let drops = Array(columns).fill(-10);

    function draw() {
      ctx.fillStyle = "rgba(0,0,0,0.12)";
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < columns; i++) {
        const ch = "ILOVEUU"[Math.floor(Math.random() * "ILOVEUU".length)];
        const yIndex = drops[i];
        const y = yIndex * fontSize;

        const color = Math.floor(yIndex) % 2 === 0 ? colorA : colorB;
        ctx.fillStyle = color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = color;
        ctx.fillText(ch, i * fontSize, y);
        ctx.shadowBlur = 0;

        if (Math.random() > 0.975 || y > h + 10) {
          drops[i] = -2;
        }
        drops[i]++;
      }
    }

    const intervalId = setInterval(draw, 33);
    function handleResize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      columns = Math.floor(w / fontSize) || 1;
      drops = Array(columns).fill(-10);
    }

    window.addEventListener("resize", handleResize);
    return () => {
      clearInterval(intervalId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // PARTICLES — NO STRUCTURE CHANGED
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const off = document.createElement("canvas");
    const offCtx = off.getContext("2d");

    function setOffSize() {
      off.width = canvas.width;
      off.height = canvas.height;
    }
    setOffSize();

    function getTargetPositions(offCtx, offCanvas, textObj, step = 6) {
      offCtx.clearRect(0, 0, offCanvas.width, offCanvas.height);
      offCtx.font = textObj.font;
      offCtx.textAlign = "center";
      offCtx.textBaseline = "middle";
      offCtx.fillStyle = "#fff";

      const isLandscapeMobile = offCanvas.width < 900 && offCanvas.width > offCanvas.height;
      if (isLandscapeMobile && textObj.lines) {
        const lineHeight = parseInt(textObj.font) * 1.2;
        const startY = offCanvas.height / 2 - (lineHeight * (textObj.lines.length - 1)) / 2;
        textObj.lines.forEach((line, i) => {
          offCtx.fillText(line, offCanvas.width / 2, startY + i * lineHeight);
        });
      } else {
        offCtx.fillText(textObj.text, offCanvas.width / 2, offCanvas.height / 2);
      }

      const img = offCtx.getImageData(0, 0, offCanvas.width, offCanvas.height);
      const pos = [];
      for (let y = 0; y < offCanvas.height; y += step) {
        for (let x = 0; x < offCanvas.width; x += step) {
          const idx = (y * offCanvas.width + x) * 4;
          if (img.data[idx + 3] > 150) pos.push({ x, y, color: textObj.color });
        }
      }
      return pos;
    }

    const allTargets = texts.map(t => getTargetPositions(offCtx, off, t));
    const maxLen = Math.max(...allTargets.map(a => a.length), 50);

    const particles = [];
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    for (let i = 0; i < maxLen; i++) {
      particles.push({
        x: cx + (Math.random() - 0.5) * 80,
        y: cy + (Math.random() - 0.5) * 80,
        size: 2 + Math.random() * 1.5,
        opacity: 1,
        color: "#ffffff",
      });
    }

    let rafId;
    function render() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${hexToRgb(p.color)},${p.opacity})`;
        ctx.fill();
      });
      rafId = requestAnimationFrame(render);
    }
    render();

    function transitionToIndex(idx) {
      const targets = allTargets[idx];
      const len = targets.length;

      particles.forEach(p => {
        gsap.killTweensOf(p);
        gsap.to(p, {
          x: p.x + (Math.random() - 0.5) * 120,
          y: p.y + (Math.random() - 0.5) * 120,
          opacity: 0.35,
          duration: 0.45,
        });
      });

      setTimeout(() => {
        particles.forEach((p, i) => {
          const t = targets[i % len];
          gsap.to(p, {
            x: t.x,
            y: t.y,
            opacity: 1,
            duration: 0.9,
          });
        });
      }, 480);
    }

    let current = 0;
    transitionToIndex(0);

    const interval = setInterval(() => {
      current++;
      if (current < texts.length) transitionToIndex(current);
      else {
        clearInterval(interval);
        gsap.delayedCall(1.5, () => {
          gsap.killTweensOf(particles);
          navigate("/stars", { replace: true }); // ← FIX SATU-SATUNYA PERUBAHAN
        });
      }
    }, 2000);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(interval);
      gsap.killTweensOf(particles);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [navigate]);

  return (
    <div className="w-full h-screen relative bg-black">
      <canvas ref={bgCanvasRef} className="absolute inset-0 z-0"></canvas>
      <canvas ref={canvasRef} className="absolute inset-0 z-10 pointer-events-none"></canvas>
    </div>
  );
}
