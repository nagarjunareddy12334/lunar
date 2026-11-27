import React, { useEffect, useRef } from 'react';

/**
 * Interactive Anime Sakura & Spirit Sparks Canvas
 * Renders drifting cherry blossom (sakura) petals, anime spirit orbs,
 * and subtle cyber-starlight sparks that gently react to mouse movements.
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

    const petalCount = Math.min(Math.floor((width * height) / 38000), 34);
    const sparkCount = Math.min(Math.floor((width * height) / 28000), 45);
    const petals = [];
    const sparks = [];

    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      active: false,
    };

    class SakuraPetal {
      constructor() {
        this.reset(true);
      }

      reset(initial = false) {
        this.x = Math.random() * width;
        this.y = initial ? Math.random() * height : -20;
        this.size = Math.random() * 6 + 4.5;
        this.vx = Math.random() * 0.65 - 0.15;
        this.vy = Math.random() * 0.75 + 0.35;
        this.angle = Math.random() * Math.PI * 2;
        this.spin = (Math.random() - 0.5) * 0.025;
        this.swayAmp = Math.random() * 0.6 + 0.2;
        this.swayFreq = Math.random() * 0.02 + 0.01;
        this.swayOffset = Math.random() * Math.PI * 2;
        this.alpha = Math.random() * 0.45 + 0.25;
        this.isNeon = Math.random() < 0.35;
      }

      update(time) {
        this.x += this.vx + Math.sin(time * this.swayFreq + this.swayOffset) * this.swayAmp;
        this.y += this.vy;
        this.angle += this.spin;

        if (mouse.active) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 160 && dist > 1) {
            const push = (1 - dist / 160) * 1.1;
            this.x += (dx / dist) * push;
            this.y += (dy / dist) * push;
          }
        }

        if (this.y > height + 24 || this.x > width + 30 || this.x < -30) {
          this.reset(false);
        }
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        ctx.beginPath();
        // Classic anime sakura petal silhouette with notched tip
        ctx.moveTo(0, -this.size);
        ctx.bezierCurveTo(
          this.size * 0.9, -this.size * 0.4,
          this.size * 0.85, this.size * 0.75,
          0, this.size
        );
        ctx.bezierCurveTo(
          -this.size * 0.85, this.size * 0.75,
          -this.size * 0.9, -this.size * 0.4,
          0, -this.size
        );
        ctx.closePath();

        if (this.isNeon) {
          ctx.fillStyle = `rgba(255, 46, 147, ${this.alpha})`;
          ctx.shadowColor = 'rgba(255, 46, 147, 0.55)';
          ctx.shadowBlur = 8;
        } else {
          ctx.fillStyle = `rgba(255, 173, 214, ${this.alpha})`;
          ctx.shadowColor = 'rgba(255, 133, 192, 0.35)';
          ctx.shadowBlur = 5;
        }
        ctx.fill();
        ctx.restore();
      }
    }

    class SpiritSpark {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 1.7 + 0.5;
        this.vx = (Math.random() - 0.5) * 0.25;
        this.vy = -Math.random() * 0.35 - 0.08;
        this.baseAlpha = Math.random() * 0.55 + 0.15;
        this.alpha = this.baseAlpha;
        this.twinkleSpeed = Math.random() * 0.03 + 0.01;
        this.twinkleOffset = Math.random() * Math.PI * 2;
        this.palette = Math.random();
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
        if (this.palette < 0.35) {
          // Cyber cyan 4-point anime star spark
          const s = this.size * 2.2;
          ctx.moveTo(this.x, this.y - s);
          ctx.lineTo(this.x + s * 0.3, this.y - s * 0.3);
          ctx.lineTo(this.x + s, this.y);
          ctx.lineTo(this.x + s * 0.3, this.y + s * 0.3);
          ctx.lineTo(this.x, this.y + s);
          ctx.lineTo(this.x - s * 0.3, this.y + s * 0.3);
          ctx.lineTo(this.x - s, this.y);
          ctx.lineTo(this.x - s * 0.3, this.y - s * 0.3);
          ctx.closePath();
          ctx.fillStyle = `rgba(0, 229, 255, ${this.alpha})`;
          ctx.shadowColor = 'rgba(0, 229, 255, 0.7)';
          ctx.shadowBlur = 6;
        } else if (this.palette < 0.6) {
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 214, 0, ${this.alpha * 0.85})`;
          ctx.shadowColor = 'rgba(255, 214, 0, 0.5)';
          ctx.shadowBlur = 5;
        } else {
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(199, 210, 254, ${this.alpha * 0.7})`;
          ctx.shadowBlur = 2;
        }
        ctx.fill();
        ctx.restore();
      }
    }

    for (let i = 0; i < petalCount; i++) petals.push(new SakuraPetal());
    for (let i = 0; i < sparkCount; i++) sparks.push(new SpiritSpark());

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

      for (let i = 0; i < sparks.length; i++) {
        sparks[i].update(time);
        sparks[i].draw();
      }

      for (let i = 0; i < petals.length; i++) {
        petals[i].update(time);
        petals[i].draw();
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
      className="fixed inset-0 pointer-events-none z-0 opacity-80"
      style={{ willChange: 'transform' }}
    />
  );
}
