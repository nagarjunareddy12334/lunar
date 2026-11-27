import React, { useEffect, useRef } from 'react';

/**
 * Interactive One Piece Grand Line Canvas
 * Renders drifting Conqueror's Haki crimson/gold sparks, Gear 5 lightning motes,
 * and ocean starlight compass flecks that react gently to the cursor.
 */
export default function CelestialCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const emberCount = Math.min(Math.floor((width * height) / 32000), 42);
    const starCount = Math.min(Math.floor((width * height) / 26000), 50);
    const embers = [];
    const stars = [];

    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      active: false,
    };

    class HakiEmber {
      constructor() {
        this.reset(true);
      }

      reset(initial = false) {
        this.x = Math.random() * width;
        this.y = initial ? Math.random() * height : height + 20;
        this.size = Math.random() * 2.8 + 1.2;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = -(Math.random() * 0.75 + 0.35);
        this.swayAmp = Math.random() * 0.55 + 0.15;
        this.swayFreq = Math.random() * 0.025 + 0.01;
        this.swayOffset = Math.random() * Math.PI * 2;
        this.alpha = Math.random() * 0.55 + 0.25;
        this.kind = Math.random();
      }

      update(time) {
        this.x += this.vx + Math.sin(time * this.swayFreq + this.swayOffset) * this.swayAmp;
        this.y += this.vy;

        if (mouse.active) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 170 && dist > 1) {
            const push = (1 - dist / 170) * 1.2;
            this.x += (dx / dist) * push;
            this.y += (dy / dist) * push;
          }
        }

        if (this.y < -20 || this.x < -30 || this.x > width + 30) {
          this.reset(false);
        }
      }

      draw() {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        if (this.kind < 0.42) {
          // Pirate King Gold treasure ember
          ctx.fillStyle = `rgba(245, 183, 0, ${this.alpha})`;
          ctx.shadowColor = 'rgba(245, 183, 0, 0.7)';
          ctx.shadowBlur = 8;
        } else if (this.kind < 0.78) {
          // Conqueror's Haki crimson ember
          ctx.fillStyle = `rgba(230, 57, 70, ${this.alpha})`;
          ctx.shadowColor = 'rgba(230, 57, 70, 0.75)';
          ctx.shadowBlur = 8;
        } else {
          // Devil Fruit violet spark
          ctx.fillStyle = `rgba(168, 85, 247, ${this.alpha})`;
          ctx.shadowColor = 'rgba(168, 85, 247, 0.65)';
          ctx.shadowBlur = 7;
        }
        ctx.fill();
        ctx.restore();
      }
    }

    class OceanStar {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 1.6 + 0.5;
        this.vx = (Math.random() - 0.5) * 0.2;
        this.vy = (Math.random() - 0.5) * 0.2;
        this.baseAlpha = Math.random() * 0.5 + 0.15;
        this.alpha = this.baseAlpha;
        this.twinkleSpeed = Math.random() * 0.03 + 0.01;
        this.twinkleOffset = Math.random() * Math.PI * 2;
        this.isCompass = Math.random() < 0.35;
      }

      update(time) {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;

        this.alpha = this.baseAlpha + Math.sin(time * this.twinkleSpeed + this.twinkleOffset) * 0.25;
        if (this.alpha < 0.05) this.alpha = 0.05;
      }

      draw() {
        ctx.save();
        ctx.beginPath();
        if (this.isCompass) {
          // 4-point Grand Line Log Pose compass star
          const s = this.size * 2.4;
          ctx.moveTo(this.x, this.y - s);
          ctx.lineTo(this.x + s * 0.28, this.y - s * 0.28);
          ctx.lineTo(this.x + s, this.y);
          ctx.lineTo(this.x + s * 0.28, this.y + s * 0.28);
          ctx.lineTo(this.x, this.y + s);
          ctx.lineTo(this.x - s * 0.28, this.y + s * 0.28);
          ctx.lineTo(this.x - s, this.y);
          ctx.lineTo(this.x - s * 0.28, this.y - s * 0.28);
          ctx.closePath();
          ctx.fillStyle = `rgba(56, 189, 248, ${this.alpha})`;
          ctx.shadowColor = 'rgba(56, 189, 248, 0.7)';
          ctx.shadowBlur = 6;
        } else {
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(244, 228, 193, ${this.alpha * 0.7})`;
          ctx.shadowBlur = 2;
        }
        ctx.fill();
        ctx.restore();
      }
    }

    for (let i = 0; i < emberCount; i++) embers.push(new HakiEmber());
    for (let i = 0; i < starCount; i++) stars.push(new OceanStar());

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.body.addEventListener('mouseleave', handleMouseLeave);

    let time = 0;

    const render = () => {
      time += 1;
      mouse.x += (mouse.targetX - mouse.x) * 0.12;
      mouse.y += (mouse.targetY - mouse.y) * 0.12;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        stars[i].update(time);
        stars[i].draw();
      }

      for (let i = 0; i < embers.length; i++) {
        embers[i].update(time);
        embers[i].draw();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-85"
      style={{ willChange: 'transform' }}
    />
  );
}
