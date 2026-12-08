import { useEffect, useRef } from 'react';

const COLORS = ['#8B7CFF', '#57D6B5'];
const CONNECTION_DISTANCE = 150;

/**
 * Constellation background used by the project pages.
 */
export default function ParticleNetwork() {
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return undefined;

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        container.appendChild(canvas);

        let width = 0;
        let height = 0;
        let particles = [];
        let animId = null;

        const resize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.6;
                this.vy = (Math.random() - 0.5) * 0.6;
                this.radius = Math.random() * 2.5 + 1.5;
                this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
                this.alpha = Math.random() * 0.5 + 0.3;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x <= 0 || this.x >= width) this.vx *= -1;
                if (this.y <= 0 || this.y >= height) this.vy *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.globalAlpha = this.alpha;
                ctx.fill();
                ctx.globalAlpha = 1;
            }
        }

        const initParticles = () => {
            const count = Math.min(70, Math.floor((width * height) / 18000));
            particles = [];

            for (let index = 0; index < count; index += 1) {
                particles.push(new Particle());
            }
        };

        const drawConnections = () => {
            for (let i = 0; i < particles.length; i += 1) {
                for (let j = i + 1; j < particles.length; j += 1) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < CONNECTION_DISTANCE) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = distance < 75 ? '#8B7CFF' : '#57D6B5';
                        ctx.globalAlpha = 1 - distance / CONNECTION_DISTANCE;
                        ctx.lineWidth = 0.6;
                        ctx.stroke();
                        ctx.globalAlpha = 1;
                    }
                }
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            particles.forEach((particle) => {
                particle.update();
                particle.draw();
            });

            drawConnections();

            animId = requestAnimationFrame(animate);
        };

        const start = () => {
            if (animId !== null || reducedMotion.matches) return;

            resize();
            initParticles();
            animate();
        };

        const stop = () => {
            if (animId !== null) {
                cancelAnimationFrame(animId);
                animId = null;
            }

            ctx.clearRect(0, 0, width, height);
        };

        const onReducedMotionChange = () => {
            if (reducedMotion.matches) {
                stop();
            } else {
                start();
            }
        };

        window.addEventListener('resize', resize);
        reducedMotion.addEventListener('change', onReducedMotionChange);
        start();

        return () => {
            stop();
            window.removeEventListener('resize', resize);
            reducedMotion.removeEventListener('change', onReducedMotionChange);
            canvas.remove();
        };
    }, []);

    return <div className="particle-network" aria-hidden="true" ref={containerRef} />;
}
