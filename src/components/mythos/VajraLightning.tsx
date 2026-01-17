
import { useEffect, useRef } from 'react';

interface VajraLightningProps {
    enabled?: boolean;
    frequency?: 'low' | 'medium' | 'high' | 'chaos';
    color?: string;
}

const VajraLightning = ({ enabled = true, frequency = 'medium', color = '#00bfff' }: VajraLightningProps) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    // Refs to keep values fresh in animation loop without re-running effect
    const settingsRef = useRef({ enabled, frequency, color });

    useEffect(() => {
        settingsRef.current = { enabled, frequency, color };
    }, [enabled, frequency, color]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let bolts: Bolt[] = [];
        let lastStrikeTime = 0;
        let nextStrikeDelay = 0; // Will be set in loop

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', resize);
        resize();

        interface Point { x: number; y: number; }

        class Bolt {
            segments: Point[];
            branches: Bolt[];
            life: number;
            totalLife: number;
            color: string;
            width: number;
            alpha: number;
            generation: number;

            constructor(start?: Point, end?: Point, lineWidth?: number, lifeSpan?: number, generation: number = 0) {
                this.totalLife = lifeSpan || (5 + Math.random() * 10); // Shorter life for snappy feel
                this.life = this.totalLife;
                this.color = settingsRef.current.color;
                this.width = lineWidth || (0.5 + Math.random() * 1.0); // Very thin, sharp lines
                this.alpha = 1;
                this.branches = [];
                this.generation = generation;

                if (!start || !end) {
                    // Main Bolt Logic (Gen 0)
                    const side = Math.floor(Math.random() * 3);
                    const borderSize = Math.min(window.innerWidth * 0.08, 100); // Max 100px or 8%

                    if (side === 0) { // Left Border
                        start = { x: Math.random() * borderSize, y: -50 };
                        end = { x: Math.random() * borderSize, y: window.innerHeight + 50 };
                    } else if (side === 1) { // Right Border
                        start = { x: window.innerWidth - (Math.random() * borderSize), y: -50 };
                        end = { x: window.innerWidth - (Math.random() * borderSize), y: window.innerHeight + 50 };
                    } else { // Top Border
                        start = { x: Math.random() * window.innerWidth, y: -50 };
                        end = { x: Math.random() * window.innerWidth, y: window.innerHeight * 0.15 }; // Very shallow top
                    }
                }

                this.segments = this.generateSegments(start!, end!, 50); // Less jagged (was 100)
            }

            generateSegments(start: Point, end: Point, displacement: number): Point[] {
                if (displacement < 4) { return [start, end]; }

                const midX = (start.x + end.x) / 2;
                const midY = (start.y + end.y) / 2;
                const normalX = -(start.y - end.y);
                const normalY = (start.x - end.x);
                const len = Math.sqrt(normalX * normalX + normalY * normalY);

                const offsetX = (normalX / len) * (Math.random() - 0.5) * displacement;
                const offsetY = (normalY / len) * (Math.random() - 0.5) * displacement;

                const mid = { x: midX + offsetX, y: midY + offsetY };

                // Branching Logic
                // sparse branching
                if (this.width > 0.5 && Math.random() < 0.2 && this.generation < 2) { // 20% chance
                    const branchAngle = (Math.random() - 0.5) * Math.PI / 3;
                    const branchLen = len * 0.4; // Shorter branches

                    const dirX = (end.x - start.x) / (len || 1);
                    const dirY = (end.y - start.y) / (len || 1);

                    const branchDirX = dirX * Math.cos(branchAngle) - dirY * Math.sin(branchAngle);
                    const branchDirY = dirX * Math.sin(branchAngle) + dirY * Math.cos(branchAngle);

                    const branchEnd = {
                        x: mid.x + branchDirX * branchLen,
                        y: mid.y + branchDirY * branchLen
                    };

                    const branch = new Bolt(mid, branchEnd, this.width * 0.6, this.totalLife * 0.8, this.generation + 1);
                    this.branches.push(branch);
                }

                const seg1 = this.generateSegments(start, mid, displacement / 2);
                const seg2 = this.generateSegments(mid, end, displacement / 2);

                return [...seg1, ...seg2.slice(1)];
            }

            update() {
                this.life--;
                this.alpha = this.life / this.totalLife;
                this.branches.forEach(b => b.update());
            }

            draw(ctx: CanvasRenderingContext2D) {
                if (this.life <= 0) return;

                ctx.save();
                ctx.globalCompositeOperation = 'lighter'; // Additive blending for glow
                ctx.globalAlpha = this.alpha * 0.8; // Slightly transparent
                ctx.strokeStyle = this.color;
                ctx.lineWidth = this.width;
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';

                ctx.shadowBlur = 10; // Tighter glow
                ctx.shadowColor = this.color;

                ctx.beginPath();
                if (this.segments.length > 0) {
                    ctx.moveTo(this.segments[0].x, this.segments[0].y);
                    for (let i = 1; i < this.segments.length; i++) {
                        ctx.lineTo(this.segments[i].x, this.segments[i].y);
                    }
                }
                ctx.stroke();

                ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
                ctx.lineWidth = Math.max(0.5, this.width * 0.5);
                ctx.shadowBlur = 0;
                ctx.stroke();

                ctx.restore();

                // Draw branches
                this.branches.forEach(b => b.draw(ctx));
            }
        }

        const getDelay = (freq: string) => {
            switch (freq) {
                case 'low': return Math.random() * 8000 + 5000;      // 5-13s
                case 'medium': return Math.random() * 5000 + 3000;   // 3-8s
                case 'high': return Math.random() * 2000 + 1000;     // 1-3s
                case 'chaos': return Math.random() * 500 + 100;      // 0.1-0.6s
                default: return 4000;
            }
        };

        // Initialize delay
        nextStrikeDelay = getDelay(settingsRef.current.frequency);

        const animate = (time: number) => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Access latest settings from ref
            const { enabled, frequency } = settingsRef.current;

            if (enabled) {
                // Trigger new bolt?
                if (time - lastStrikeTime > nextStrikeDelay) {
                    // Mostly single bolts now, extremely rare bursts
                    const count = Math.random() > 0.95 ? 2 : 1;
                    for (let i = 0; i < count; i++) {
                        bolts.push(new Bolt());
                    }

                    lastStrikeTime = time;
                    nextStrikeDelay = getDelay(frequency);
                }
            }

            // Update and draw bolts
            bolts.forEach(bolt => {
                bolt.update();
                bolt.draw(ctx);
            });

            // Remove dead bolts
            bolts = bolts.filter(b => b.life > 0);

            animationFrameId = requestAnimationFrame(animate);
        };

        animationFrameId = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []); // Empty dependency array, we use ref for updates

    return (
        <canvas
            ref={canvasRef}
            className="vajra-lightning-overlay"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 5, // Behind content (10) and Navbar (1000)
                opacity: enabled ? 1 : 0,
                transition: 'opacity 0.5s ease'
            }}
        />
    );
};

export default VajraLightning;

