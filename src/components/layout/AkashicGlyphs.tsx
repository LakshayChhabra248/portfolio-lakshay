import { useEffect, useRef } from 'react';

const AkashicGlyphs = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let glyphs: Glyph[] = [];

        // Sanskrit characters, Binary, and some mathematical symbols
        const chars = 'अआइईउऊऋएऐओऔकखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसह०१२३४५६७८९01∞∑∏∆∇Ω';

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        class Glyph {
            x: number;
            y: number;
            text: string;
            size: number;
            opacity: number;
            speedY: number;

            constructor() {
                this.x = Math.random() * (canvas?.width || window.innerWidth);
                this.y = Math.random() * (canvas?.height || window.innerHeight);
                this.text = chars[Math.floor(Math.random() * chars.length)];
                this.size = Math.random() * 20 + 10;
                this.opacity = Math.random() * 0.1; // Very faint
                this.speedY = Math.random() * 0.5 + 0.1;
            }

            update() {
                if (!canvas) return;
                this.y -= this.speedY; // Float upwards
                this.opacity -= 0.0005;

                // Reset if off screen or invisible
                if (this.y < -50 || this.opacity <= 0) {
                    this.y = canvas.height + 50;
                    this.x = Math.random() * canvas.width;
                    this.opacity = Math.random() * 0.15;
                    this.text = chars[Math.floor(Math.random() * chars.length)];
                }
            }

            draw() {
                if (!ctx) return;
                ctx.font = `${this.size}px 'Cinzel', serif`;
                ctx.fillStyle = `rgba(255, 215, 0, ${this.opacity})`; // Golden
                ctx.fillText(this.text, this.x, this.y);
            }
        }

        const init = () => {
            glyphs = [];
            for (let i = 0; i < 50; i++) {
                glyphs.push(new Glyph());
            }
        };

        const animate = () => {
            if (!ctx || !canvas) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            glyphs.forEach(glyph => {
                glyph.update();
                glyph.draw();
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        init();
        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 0,
                pointerEvents: 'none',
                opacity: 0.6
            }}
        />
    );
};

export default AkashicGlyphs;
