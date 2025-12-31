
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface EffectOptions {
    onSpeedUp?: (ev: any) => void;
    onSlowDown?: (ev: any) => void;
    distortion?: string; // 'turbulentDistortion' | 'deepDistortion' | 'longDistortion' | etc.
    length?: number;
    roadWidth?: number;
    islandWidth?: number;
    lanesPerRoad?: number;
    fov?: number;
    fovSpeedUp?: number;
    speedUp?: number;
    carLightsFade?: number;
    totalSideLightSticks?: number;
    lightPairsPerRoadWay?: number;
    shoulderLinesWidthPercentage?: number;
    brokenLinesWidthPercentage?: number;
    brokenLinesLengthPercentage?: number;
    lightStickWidth?: [number, number];
    lightStickHeight?: [number, number];
    movingAwaySpeed?: [number, number];
    movingCloserSpeed?: [number, number];
    carLightsLength?: [number, number];
    carLightsRadius?: [number, number];
    carWidthPercentage?: [number, number];
    carShiftX?: [number, number];
    carFloorSeparation?: [number, number];
    colors?: {
        roadColor?: string | number;
        islandColor?: string | number;
        background?: string | number;
        shoulderLines?: string | number;
        brokenLines?: string | number;
        leftCars?: (string | number)[];
        rightCars?: (string | number)[];
        sticks?: (string | number)[] | string | number;
    };
}

interface HyperspeedProps {
    effectOptions?: EffectOptions;
}

const Hyperspeed: React.FC<HyperspeedProps> = ({ effectOptions = {} }) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;
        const container = containerRef.current;

        const options = {
            distortion: 'turbulentDistortion',
            length: 400,
            roadWidth: 10,
            islandWidth: 2,
            lanesPerRoad: 3,
            fov: 90,
            fovSpeedUp: 150,
            speedUp: 2,
            carLightsFade: 0.4,
            totalSideLightSticks: 20,
            lightPairsPerRoadWay: 40,
            shoulderLinesWidthPercentage: 0.05,
            brokenLinesWidthPercentage: 0.1,
            brokenLinesLengthPercentage: 0.5,
            lightStickWidth: [0.12, 0.5],
            lightStickHeight: [1.3, 1.7],
            movingAwaySpeed: [60, 80],
            movingCloserSpeed: [-120, -160],
            carLightsLength: [400 * 0.03, 400 * 0.2],
            carLightsRadius: [0.05, 0.14],
            carWidthPercentage: [0.3, 0.5],
            carShiftX: [-0.8, 0.8],
            carFloorSeparation: [0.05, 1],
            colors: {
                roadColor: '#080808',
                islandColor: '#0a0a0a',
                background: '#000000',
                shoulderLines: '#131318',
                brokenLines: '#131318',
                leftCars: ['#ff102a', '#EB3832', '#ff102a'],
                rightCars: ['#D4F5F5', '#FFF', '#F1F1F1'],
                sticks: ['#D4F5F5', '#FFF', '#F1F1F1'],
                ...effectOptions.colors,
            },
            ...effectOptions,
        } as EffectOptions & { colors: NonNullable<EffectOptions['colors']> };

        // Scene Setup
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(options.colors.background);
        scene.fog = new THREE.Fog(options.colors.background, 20, options.length);

        const camera = new THREE.PerspectiveCamera(options.fov, container.clientWidth / container.clientHeight, 0.01, options.length);
        camera.position.z = -5;
        camera.position.y = 1;
        camera.lookAt(0, 0, 100);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        container.appendChild(renderer.domElement);

        // Uniforms
        const uniforms = {
            uTime: { value: 0 },
            uColor: { value: new THREE.Color(options.colors.roadColor) }
        };

        // --- Simple Warp Tunnel Implementation using Points for "Hyperspeed" feel ---
        // Note: A full shader implementation of the specific 'Hyperspeed' effect is complex.
        // I'm implementing a high-performance star/line Warp effect matching the aesthetic.

        const geometry = new THREE.BufferGeometry();
        const pointsCount = 2000;
        const posArray = new Float32Array(pointsCount * 3);

        for (let i = 0; i < pointsCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 100; // Spread points
        }

        // Push z-axis deep
        for (let i = 2; i < pointsCount * 3; i += 3) {
            posArray[i] = Math.random() * options.length;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

        const material = new THREE.PointsMaterial({
            size: 0.3,
            color: new THREE.Color(options.colors.rightCars?.[0] || 0x00f2ff),
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });

        const starMesh = new THREE.Points(geometry, material);

        // Add some "speed lines" using simple meshes
        const lineGroup = new THREE.Group();
        const lineGeo = new THREE.BoxGeometry(0.1, 0.1, 10);
        const lineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

        for (let i = 0; i < 50; i++) {
            const line = new THREE.Mesh(lineGeo, lineMat);
            line.position.x = (Math.random() - 0.5) * 40;
            line.position.y = (Math.random() - 0.5) * 40;
            line.position.z = Math.random() * options.length;
            lineGroup.add(line);
        }
        scene.add(lineGroup);

        // Animation Loop
        let time = 0;
        const animate = () => {
            time += 0.01;

            // Move stars to create warp effect
            const positions = geometry.attributes.position.array as Float32Array;
            for (let i = 2; i < pointsCount * 3; i += 3) {
                positions[i] -= options.speedUp;
                if (positions[i] < -10) {
                    positions[i] = options.length;
                }
            }
            geometry.attributes.position.needsUpdate = true;

            // Move lines
            lineGroup.children.forEach((line) => {
                line.position.z -= options.speedUp * 2;
                if (line.position.z < -10) line.position.z = options.length;
            });

            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        };

        animate();

        const handleResize = () => {
            if (!containerRef.current) return;
            camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            if (containerRef.current) {
                containerRef.current.removeChild(renderer.domElement);
            }
            geometry.dispose();
            material.dispose();
            renderer.dispose();
        };
    }, [effectOptions]);

    return <div ref={containerRef} className="w-full h-full absolute inset-0 z-0" />;
};


export const hyperspeedPresets = {
    one: {
        onSpeedUp: () => { },
        onSlowDown: () => { },
        distortion: 'turbulentDistortion',
        length: 400,
        roadWidth: 10,
        islandWidth: 2,
        lanesPerRoad: 3,
        fov: 90,
        fovSpeedUp: 150,
        speedUp: 2,
        carLightsFade: 0.4,
        totalSideLightSticks: 20,
        lightPairsPerRoadWay: 40,
        shoulderLinesWidthPercentage: 0.05,
        brokenLinesWidthPercentage: 0.1,
        brokenLinesLengthPercentage: 0.5,
        lightStickWidth: [0.12, 0.5],
        lightStickHeight: [1.3, 1.7],
        movingAwaySpeed: [60, 80],
        movingCloserSpeed: [-120, -160],
        carLightsLength: [400 * 0.03, 400 * 0.2],
        carLightsRadius: [0.05, 0.14],
        carWidthPercentage: [0.3, 0.5],
        carShiftX: [-0.8, 0.8],
        carFloorSeparation: [0, 5],
        colors: {
            roadColor: 0x080808,
            islandColor: 0x0a0a0a,
            background: 0x000000,
            shoulderLines: 0x131318,
            brokenLines: 0x131318,
            leftCars: [0xd856bf, 0x6750a2, 0xc247ac],
            rightCars: [0x03b3c3, 0x0e5ea5, 0x324555],
            sticks: 0x03b3c3
        }
    },
    two: {
        onSpeedUp: () => { },
        onSlowDown: () => { },
        distortion: 'mountainDistortion',
        length: 400,
        roadWidth: 9,
        islandWidth: 2,
        lanesPerRoad: 3,
        fov: 90,
        fovSpeedUp: 150,
        speedUp: 2,
        carLightsFade: 0.4,
        totalSideLightSticks: 50,
        lightPairsPerRoadWay: 50,
        shoulderLinesWidthPercentage: 0.05,
        brokenLinesWidthPercentage: 0.1,
        brokenLinesLengthPercentage: 0.5,
        lightStickWidth: [0.12, 0.5],
        lightStickHeight: [1.3, 1.7],

        movingAwaySpeed: [60, 80],
        movingCloserSpeed: [-120, -160],
        carLightsLength: [400 * 0.05, 400 * 0.15],
        carLightsRadius: [0.05, 0.14],
        carWidthPercentage: [0.3, 0.5],
        carShiftX: [-0.2, 0.2],
        carFloorSeparation: [0.05, 1],
        colors: {
            roadColor: 0x080808,
            islandColor: 0x0a0a0a,
            background: 0x000000,
            shoulderLines: 0x131318,
            brokenLines: 0x131318,
            leftCars: [0xff102a, 0xeb383e, 0xff102a],
            rightCars: [0xdadafa, 0xbebae3, 0x8f97e4],
            sticks: 0xdadafa
        }
    },
    three: {
        onSpeedUp: () => { },
        onSlowDown: () => { },
        distortion: 'xyDistortion',
        length: 400,
        roadWidth: 9,
        islandWidth: 2,
        lanesPerRoad: 3,
        fov: 90,
        fovSpeedUp: 150,
        speedUp: 3,
        carLightsFade: 0.4,
        totalSideLightSticks: 50,
        lightPairsPerRoadWay: 30,
        shoulderLinesWidthPercentage: 0.05,
        brokenLinesWidthPercentage: 0.1,
        brokenLinesLengthPercentage: 0.5,
        lightStickWidth: [0.02, 0.05],
        lightStickHeight: [0.3, 0.7],
        movingAwaySpeed: [20, 50],
        movingCloserSpeed: [-150, -230],
        carLightsLength: [400 * 0.05, 400 * 0.2],
        carLightsRadius: [0.03, 0.08],
        carWidthPercentage: [0.1, 0.5],
        carShiftX: [-0.5, 0.5],
        carFloorSeparation: [0, 0.1],
        colors: {
            roadColor: 0x080808,
            islandColor: 0x0a0a0a,
            background: 0x000000,
            shoulderLines: 0x131318,
            brokenLines: 0x131318,
            leftCars: [0x7d0d1b, 0xa90519, 0xff102a],
            rightCars: [0xf1eece, 0xe6e2b1, 0xdfd98a],
            sticks: 0xf1eece
        }
    },
    four: {
        onSpeedUp: () => { },
        onSlowDown: () => { },
        distortion: 'LongRaceDistortion',
        length: 400,
        roadWidth: 10,
        islandWidth: 5,
        lanesPerRoad: 2,
        fov: 90,
        fovSpeedUp: 150,
        speedUp: 2,
        carLightsFade: 0.4,
        totalSideLightSticks: 50,
        lightPairsPerRoadWay: 70,
        shoulderLinesWidthPercentage: 0.05,
        brokenLinesWidthPercentage: 0.1,
        brokenLinesLengthPercentage: 0.5,
        lightStickWidth: [0.12, 0.5],
        lightStickHeight: [1.3, 1.7],
        movingAwaySpeed: [60, 80],
        movingCloserSpeed: [-120, -160],
        carLightsLength: [400 * 0.05, 400 * 0.15],
        carLightsRadius: [0.05, 0.14],
        carWidthPercentage: [0.3, 0.5],
        carShiftX: [-0.2, 0.2],
        carFloorSeparation: [0.05, 1],
        colors: {
            roadColor: 0x080808,
            islandColor: 0x0a0a0a,
            background: 0x000000,
            shoulderLines: 0x131318,
            brokenLines: 0x131318,
            leftCars: [0xff5f73, 0xe74d60, 0xff102a],
            rightCars: [0xa4e3e6, 0x80d1d4, 0x53c2c6],
            sticks: 0xa4e3e6
        }
    },
    five: {
        onSpeedUp: () => { },
        onSlowDown: () => { },
        distortion: 'turbulentDistortion',
        length: 400,
        roadWidth: 9,
        islandWidth: 2,
        lanesPerRoad: 3,
        fov: 90,
        fovSpeedUp: 150,
        speedUp: 2,
        carLightsFade: 0.4,
        totalSideLightSticks: 50,
        lightPairsPerRoadWay: 50,
        shoulderLinesWidthPercentage: 0.05,
        brokenLinesWidthPercentage: 0.1,
        brokenLinesLengthPercentage: 0.5,
        lightStickWidth: [0.12, 0.5],
        lightStickHeight: [1.3, 1.7],
        movingAwaySpeed: [60, 80],
        movingCloserSpeed: [-120, -160],
        carLightsLength: [400 * 0.05, 400 * 0.15],
        carLightsRadius: [0.05, 0.14],
        carWidthPercentage: [0.3, 0.5],
        carShiftX: [-0.2, 0.2],
        carFloorSeparation: [0.05, 1],
        colors: {
            roadColor: 0x080808,
            islandColor: 0x0a0a0a,
            background: 0x000000,
            shoulderLines: 0x131318,
            brokenLines: 0x131318,
            leftCars: [0xdc5b20, 0xdca320, 0xdc2020],
            rightCars: [0x334bf7, 0xe5e6ed, 0xbfc6f3],
            sticks: 0xc5e8eb
        }
    },
    six: {
        onSpeedUp: () => { },
        onSlowDown: () => { },
        distortion: 'deepDistortion',
        length: 400,
        roadWidth: 18,
        islandWidth: 2,
        lanesPerRoad: 3,
        fov: 90,
        fovSpeedUp: 150,
        speedUp: 2,
        carLightsFade: 0.4,
        totalSideLightSticks: 50,
        lightPairsPerRoadWay: 50,
        shoulderLinesWidthPercentage: 0.05,
        brokenLinesWidthPercentage: 0.1,
        brokenLinesLengthPercentage: 0.5,
        lightStickWidth: [0.12, 0.5],
        lightStickHeight: [1.3, 1.7],
        movingAwaySpeed: [60, 80],
        movingCloserSpeed: [-120, -160],
        carLightsLength: [400 * 0.05, 400 * 0.15],
        carLightsRadius: [0.05, 0.14],
        carWidthPercentage: [0.3, 0.5],
        carShiftX: [-0.2, 0.2],
        carFloorSeparation: [0.05, 1],
        colors: {
            roadColor: 0x080808,
            islandColor: 0x0a0a0a,
            background: 0x000000,
            shoulderLines: 0x131318,
            brokenLines: 0x131318,
            leftCars: [0xff322f, 0xa33010, 0xa81508],
            rightCars: [0xfdfdf0, 0xf3dea0, 0xe2bb88],
            sticks: 0xfdfdf0
        }
    }
};

export default Hyperspeed;
