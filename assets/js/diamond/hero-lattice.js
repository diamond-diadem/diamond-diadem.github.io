/*!
 * Hero lattice: the honeycomb behind the home hero melts in patches and
 * grows back from a nucleus, always ending as the perfect honeycomb. The
 * cursor acts as heat. It replaces the still CSS lattice (.home-hero::after)
 * only once it has drawn, and never runs under prefers-reduced-motion or
 * where the hero's mask is unsupported, so those visitors keep the still one.
 * See "The home hero lattice crystallises" in Design_decisions.md.
 */

(() => {
    'use strict';

    // Same tile as site-header-lattice() in _site-header.scss
    const BOND = 16;
    const RISE = (BOND * Math.sqrt(3)) / 2;
    const TILE_WIDTH = 3 * BOND;
    const TILE_HEIGHT = 2 * RISE;
    const ATOM_RADIUS = 1.6;
    const BOND_OPACITY = 0.1;
    const ATOM_OPACITY = 0.16;
    const GLOW_OPACITY = 0.62;
    // Bonds stretched past this length fade out: the crystal is broken there
    const BOND_BREAK = { full: 18, gone: 27 };
    // Drawing by opacity step keeps thousands of bonds to a few strokes
    const OPACITY_STEPS = [0.03, 0.05, 0.07, 0.1, 0.13, 0.16, 0.2, 0.25, 0.31, 0.38, 0.46, 0.55, 0.65, 0.78];

    // The visible part of the .home-hero mask, as fractions of the box
    const MASK = { left: 0.4, right: 0.95, top: 0.2, bottom: 0.75 };

    const RHYTHM = {
        firstMelt: 1.5,
        pause: [3.5, 8],
        fullMeltEvery: 4,
        pauseAfterFullMelt: [9, 12],
    };
    const MELT = {
        radius: [60, 150],
        hold: [1.4, 2.4],
        growthSpeed: [55, 80],
        clickRadius: 120,
    };
    const HEAT = { pushRadius: 80, push: 420, meltRadius: 52, minSpeed: 15 };
    const SPRING = { stiffness: 30, damping: 8.5 };
    const GAS = { kick: 140, friction: 1.5, tether: 1.2 };

    const hero = document.querySelector('.home-hero');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!hero || reducedMotion.matches || !CSS.supports('mask-composite', 'intersect')) {
        return;
    }

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');

    if (!context) {
        return;
    }

    const random = (min, max) => min + Math.random() * (max - min);
    const randomIn = ([min, max]) => random(min, max);
    const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
    const seconds = () => performance.now() / 1000;
    // Sum of uniforms: a cheap bell curve, good enough for thermal agitation
    const noise = () => (Math.random() + Math.random() + Math.random() - 1.5) * 2;

    // ------------------------------------------------------------------
    // Lattice: atoms and bonds, laid only where the mask lets them show

    function createLattice(width, height) {
        const margin = 2 * TILE_WIDTH;
        const minX = MASK.left * width - margin;
        const maxY = MASK.bottom * height + margin;
        const points = [];

        for (let oy = -TILE_HEIGHT; oy < maxY; oy += TILE_HEIGHT) {
            for (let ox = Math.floor(minX / TILE_WIDTH) * TILE_WIDTH; ox < width + TILE_WIDTH; ox += TILE_WIDTH) {
                points.push([ox, oy + RISE], [ox + 8, oy], [ox + 24, oy], [ox + 32, oy + RISE]);
            }
        }

        const count = points.length;
        const lattice = {
            count,
            homeX: Float32Array.from(points, (p) => p[0]),
            homeY: Float32Array.from(points, (p) => p[1]),
            x: Float32Array.from(points, (p) => p[0]),
            y: Float32Array.from(points, (p) => p[1]),
            vx: new Float32Array(count),
            vy: new Float32Array(count),
            glow: new Float32Array(count),
        };
        const bonds = findBonds(lattice);
        lattice.bondFrom = Int32Array.from(bonds, (b) => b[0]);
        lattice.bondTo = Int32Array.from(bonds, (b) => b[1]);
        return lattice;
    }

    function findBonds({ count, homeX, homeY }) {
        const cellSize = 20;
        const cells = new Map();
        const cellKey = (cx, cy) => `${cx},${cy}`;
        const bonds = [];

        for (let atom = 0; atom < count; atom++) {
            const cx = Math.floor(homeX[atom] / cellSize);
            const cy = Math.floor(homeY[atom] / cellSize);

            for (let dx = -1; dx <= 1; dx++) {
                for (let dy = -1; dy <= 1; dy++) {
                    for (const other of cells.get(cellKey(cx + dx, cy + dy)) || []) {
                        const distance = Math.hypot(homeX[atom] - homeX[other], homeY[atom] - homeY[other]);
                        if (Math.abs(distance - BOND) < 1) {
                            bonds.push([other, atom]);
                        }
                    }
                }
            }

            const key = cellKey(cx, cy);
            if (!cells.has(key)) {
                cells.set(key, []);
            }
            cells.get(key).push(atom);
        }

        return bonds;
    }

    // ------------------------------------------------------------------
    // Crystal: which atoms are free, when they bind again, how they move

    function createCrystal(lattice) {
        const free = new Uint8Array(lattice.count);
        const bindAt = new Float64Array(lattice.count);
        const settled = new Uint8Array(lattice.count).fill(1);

        // Atoms within radius leave their sites; after the hold, they bind
        // again from the nearest nucleus outward, so the crystal regrows.
        function melt(centre, radius, nuclei, time) {
            const hold = randomIn(MELT.hold);
            const growthSpeed = randomIn(MELT.growthSpeed);

            for (let atom = 0; atom < lattice.count; atom++) {
                const x = lattice.homeX[atom];
                const y = lattice.homeY[atom];
                const ragged = radius * random(0.88, 1.12);

                if (Math.hypot(x - centre.x, y - centre.y) > ragged) {
                    continue;
                }

                const toNucleus = Math.min(...nuclei.map((n) => Math.hypot(x - n.x, y - n.y)));
                const angle = random(0, 2 * Math.PI);
                const speed = random(15, 60);
                lattice.vx[atom] += Math.cos(angle) * speed;
                lattice.vy[atom] += Math.sin(angle) * speed;
                release(atom, time + hold + toNucleus / growthSpeed + random(0, 0.35));
            }
        }

        function release(atom, until) {
            free[atom] = 1;
            settled[atom] = 0;
            bindAt[atom] = Math.max(bindAt[atom], until);
        }

        function heat(pointer, time, dt) {
            const melting = pointer.speed() > HEAT.minSpeed && time - pointer.movedAt < 0.12;

            for (let atom = 0; atom < lattice.count; atom++) {
                const dx = lattice.x[atom] - pointer.x;
                const dy = lattice.y[atom] - pointer.y;
                const distance = Math.hypot(dx, dy) || 1;

                if (distance >= HEAT.pushRadius) {
                    continue;
                }

                const strength = 1 - distance / HEAT.pushRadius;
                const push = HEAT.push * strength * strength * dt;
                lattice.vx[atom] += (dx / distance) * push;
                lattice.vy[atom] += (dy / distance) * push;

                // The trail recrystallises from its edges inward
                if (melting && distance < HEAT.meltRadius) {
                    release(atom, time + 0.35 + strength * 0.7 + random(0, 0.25));
                }
            }
        }

        // Returns whether anything still moves, so a still crystal costs nothing
        function step(time, dt) {
            const fade = Math.exp(-2.5 * dt);
            const friction = Math.exp(-GAS.friction * dt);
            const kick = GAS.kick * Math.sqrt(dt);
            let moving = false;

            for (let atom = 0; atom < lattice.count; atom++) {
                if (free[atom] && time >= bindAt[atom]) {
                    free[atom] = 0;
                }

                if (free[atom]) {
                    driftAsGas(atom, friction, kick, dt);
                    lattice.glow[atom] = Math.max(lattice.glow[atom] * fade, 0.12);
                } else {
                    springToSite(atom, dt);
                    lattice.glow[atom] *= fade;
                }

                lattice.x[atom] += lattice.vx[atom] * dt;
                lattice.y[atom] += lattice.vy[atom] * dt;
                moving ||= free[atom] === 1 || !settled[atom] || lattice.glow[atom] > 0.01;
            }

            return moving;
        }

        function driftAsGas(atom, friction, kick, dt) {
            lattice.vx[atom] = lattice.vx[atom] * friction + noise() * kick + (lattice.homeX[atom] - lattice.x[atom]) * GAS.tether * dt;
            lattice.vy[atom] = lattice.vy[atom] * friction + noise() * kick + (lattice.homeY[atom] - lattice.y[atom]) * GAS.tether * dt;
        }

        function springToSite(atom, dt) {
            const offX = lattice.homeX[atom] - lattice.x[atom];
            const offY = lattice.homeY[atom] - lattice.y[atom];
            lattice.vx[atom] += (SPRING.stiffness * offX - SPRING.damping * lattice.vx[atom]) * dt;
            lattice.vy[atom] += (SPRING.stiffness * offY - SPRING.damping * lattice.vy[atom]) * dt;

            if (!settled[atom] && Math.abs(offX) + Math.abs(offY) < 1.2) {
                settled[atom] = 1;
                lattice.glow[atom] = 1;
            }

            // Back in place and at rest: pin it, so the crystal can sleep
            if (settled[atom] && Math.abs(offX) + Math.abs(offY) < 0.05 && Math.hypot(lattice.vx[atom], lattice.vy[atom]) < 0.5) {
                lattice.x[atom] = lattice.homeX[atom];
                lattice.y[atom] = lattice.homeY[atom];
                lattice.vx[atom] = 0;
                lattice.vy[atom] = 0;
            }
        }

        return { melt, heat, step };
    }

    // ------------------------------------------------------------------
    // Drawing

    function stepOf(opacity) {
        if (opacity < 0.018) {
            return -1;
        }
        let step = 0;
        while (step < OPACITY_STEPS.length - 1 && opacity > (OPACITY_STEPS[step] + OPACITY_STEPS[step + 1]) / 2) {
            step++;
        }
        return step;
    }

    function draw(lattice, ink, width, height) {
        context.clearRect(0, 0, width, height);
        context.strokeStyle = ink;
        context.fillStyle = ink;
        context.lineWidth = 1;
        drawBonds(lattice);
        drawAtoms(lattice);
        context.globalAlpha = 1;
    }

    function drawBonds({ x, y, glow, bondFrom, bondTo }) {
        const steps = new Int8Array(bondFrom.length);

        for (let bond = 0; bond < bondFrom.length; bond++) {
            const a = bondFrom[bond];
            const b = bondTo[bond];
            const length = Math.hypot(x[b] - x[a], y[b] - y[a]);
            const intact = clamp((BOND_BREAK.gone - length) / (BOND_BREAK.gone - BOND_BREAK.full));
            const light = Math.min(1, (glow[a] + glow[b]) / 2);
            steps[bond] = intact > 0 ? stepOf((BOND_OPACITY + GLOW_OPACITY * light) * intact) : -1;
        }

        OPACITY_STEPS.forEach((opacity, step) => {
            context.beginPath();
            for (let bond = 0; bond < steps.length; bond++) {
                if (steps[bond] === step) {
                    context.moveTo(x[bondFrom[bond]], y[bondFrom[bond]]);
                    context.lineTo(x[bondTo[bond]], y[bondTo[bond]]);
                }
            }
            context.globalAlpha = opacity;
            context.stroke();
        });
    }

    function drawAtoms({ count, x, y, glow }) {
        for (let atom = 0; atom < count; atom++) {
            if (glow[atom] > 0.22) {
                context.globalAlpha = 0.11 * glow[atom];
                context.beginPath();
                context.arc(x[atom], y[atom], ATOM_RADIUS + 5.5 * glow[atom], 0, 2 * Math.PI);
                context.fill();
            }
        }

        OPACITY_STEPS.forEach((opacity, step) => {
            context.beginPath();
            for (let atom = 0; atom < count; atom++) {
                if (stepOf(ATOM_OPACITY + GLOW_OPACITY * Math.min(1, glow[atom])) === step) {
                    const radius = ATOM_RADIUS * (1 + 0.6 * glow[atom]);
                    context.moveTo(x[atom] + radius, y[atom]);
                    context.arc(x[atom], y[atom], radius, 0, 2 * Math.PI);
                }
            }
            context.globalAlpha = opacity;
            context.fill();
        });
    }

    // ------------------------------------------------------------------
    // Pointer: mouse and pen only; a tap melts a patch, scrolling is untouched

    function createPointer() {
        const pointer = { x: 0, y: 0, vx: 0, vy: 0, inside: false, movedAt: -1, speed: () => Math.hypot(pointer.vx, pointer.vy) };

        hero.addEventListener('pointermove', (event) => {
            const { x, y } = toCanvas(event);
            const time = seconds();
            if (pointer.inside) {
                const dt = Math.max(0.008, time - pointer.movedAt);
                pointer.vx = pointer.vx * 0.6 + (0.4 * (x - pointer.x)) / dt;
                pointer.vy = pointer.vy * 0.6 + (0.4 * (y - pointer.y)) / dt;
            }
            Object.assign(pointer, { x, y, movedAt: time, inside: event.pointerType !== 'touch' });
            wake();
        }, { passive: true });

        hero.addEventListener('pointerleave', () => {
            Object.assign(pointer, { inside: false, vx: 0, vy: 0 });
        }, { passive: true });

        return pointer;
    }

    function toCanvas(event) {
        const box = canvas.getBoundingClientRect();
        return { x: event.clientX - box.left, y: event.clientY - box.top };
    }

    // ------------------------------------------------------------------
    // Scene: size, rhythm of the melts, animation loop

    const pointer = createPointer();
    const scene = { width: 0, height: 0, lattice: null, crystal: null, ink: '', nextMelt: 0, melts: 0 };
    let frame = 0;
    let lastTime = 0;
    let onScreen = true;

    function resize() {
        const box = canvas.getBoundingClientRect();
        const ratio = Math.min(2, window.devicePixelRatio || 1);

        if (Math.round(box.width) === Math.round(scene.width) && Math.round(box.height) === Math.round(scene.height)) {
            return;
        }

        scene.width = box.width;
        scene.height = box.height;
        canvas.width = Math.round(box.width * ratio);
        canvas.height = Math.round(box.height * ratio);
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        scene.lattice = createLattice(scene.width, scene.height);
        scene.crystal = createCrystal(scene.lattice);
        scene.nextMelt = seconds() + RHYTHM.firstMelt;
        draw(scene.lattice, scene.ink, scene.width, scene.height);
        hero.classList.add('home-hero--animated');
        wake();
    }

    function readInk() {
        scene.ink = getComputedStyle(hero).getPropertyValue('--home-accent').trim();
        if (scene.lattice) {
            draw(scene.lattice, scene.ink, scene.width, scene.height);
        }
    }

    function visiblePoint() {
        const fraction = (min, max) => random(min + 0.1 * (max - min), max);
        return {
            x: fraction(MASK.left, MASK.right) * scene.width,
            y: random(MASK.top * 0.5, MASK.bottom * 0.8) * scene.height,
        };
    }

    function meltOnSchedule(time) {
        if (time < scene.nextMelt) {
            return;
        }

        scene.melts++;
        if (scene.melts % RHYTHM.fullMeltEvery === 0) {
            const centre = { x: 0.8 * scene.width, y: 0.25 * scene.height };
            const nuclei = [visiblePoint(), visiblePoint(), visiblePoint()];
            scene.crystal.melt(centre, Math.max(scene.width, scene.height), nuclei, time);
            scene.nextMelt = time + randomIn(RHYTHM.pauseAfterFullMelt);
        } else {
            const centre = visiblePoint();
            const radius = randomIn(MELT.radius);
            const nucleus = { x: centre.x + random(-0.4, 0.4) * radius, y: centre.y + random(-0.4, 0.4) * radius };
            scene.crystal.melt(centre, radius, [nucleus], time);
            scene.nextMelt = time + randomIn(RHYTHM.pause);
        }
    }

    function tick() {
        frame = 0;
        if (!onScreen || document.hidden) {
            return;
        }

        const time = seconds();
        const dt = Math.min(0.05, Math.max(0.001, time - lastTime));
        lastTime = time;

        meltOnSchedule(time);
        if (pointer.inside) {
            scene.crystal.heat(pointer, time, dt);
        }
        const moving = scene.crystal.step(time, dt);
        draw(scene.lattice, scene.ink, scene.width, scene.height);

        // A still crystal sleeps until the next melt instead of redrawing
        if (moving || (pointer.inside && time - pointer.movedAt < 1)) {
            frame = requestAnimationFrame(tick);
        } else {
            window.setTimeout(wake, Math.max(0, (scene.nextMelt - time) * 1000));
        }
    }

    function wake() {
        if (!frame && scene.lattice) {
            lastTime = seconds();
            frame = requestAnimationFrame(tick);
        }
    }

    function stop() {
        cancelAnimationFrame(frame);
        frame = 0;
        resizeObserver.disconnect();
        scene.lattice = null;
        canvas.remove();
        hero.classList.remove('home-hero--animated');
    }

    canvas.className = 'home-hero__lattice';
    canvas.setAttribute('aria-hidden', 'true');
    hero.prepend(canvas);
    readInk();

    hero.addEventListener('pointerdown', (event) => {
        if (!scene.lattice || event.target.closest('a, button')) {
            return;
        }
        const centre = toCanvas(event);
        scene.crystal.melt(centre, MELT.clickRadius, [centre], seconds());
        wake();
    }, { passive: true });

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(hero);
    new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        wake();
    }).observe(hero);
    document.addEventListener('visibilitychange', wake);
    new MutationObserver(readInk).observe(document.documentElement, { attributes: true, attributeFilter: ['data-bs-theme'] });
    reducedMotion.addEventListener('change', stop);
})();
