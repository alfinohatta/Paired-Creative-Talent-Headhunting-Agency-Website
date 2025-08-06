'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeScene = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(45, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.set(0, 2, 8);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    currentMount.appendChild(renderer.domElement);

    // Materials
    const blobMaterial = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("hsl(190, 100%, 80%)"),
        transmission: 1.0,
        roughness: 0.05,
        metalness: 0.1,
        thickness: 0.8,
        ior: 1.5,
    });

    const floorMaterial = new THREE.MeshStandardMaterial({
        color: 0x888888,
        roughness: 0.8,
        metalness: 0.2,
    })

    // Geometry
    const geometry = new THREE.SphereGeometry(1.5, 128, 128);
    const blob = new THREE.Mesh(geometry, blobMaterial);
    blob.castShadow = true;
    blob.position.y = 1.6;
    scene.add(blob);

    // Floor
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);


    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
    directionalLight.position.set(8, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 30;
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(new THREE.Color("hsl(16, 100%, 50%)"), 50, 20);
    pointLight.position.set(-5, 3, -5);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(new THREE.Color("hsl(190, 100%, 50%)"), 50, 20);
    pointLight2.position.set(5, 3, 5);
    scene.add(pointLight2);

    // Animation
    const clock = new THREE.Clock();
    const originalPositions = Float32Array.from(geometry.attributes.position.array);

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Deform blob
      const positions = geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < positions.length; i += 3) {
        const x = originalPositions[i];
        const y = originalPositions[i + 1];
        const z = originalPositions[i + 2];
        
        const offset = Math.sin(x * 2 + elapsedTime) * Math.cos(y * 2 - elapsedTime) * Math.sin(z * 2 + elapsedTime) * 0.2;
        
        positions[i] = x + offset;
        positions[i+1] = y + offset;
        positions[i+2] = z + offset;
      }
      geometry.attributes.position.needsUpdate = true;
      geometry.computeVertexNormals();

      // Rotation
      blob.rotation.y = elapsedTime * 0.1;
      blob.rotation.x = elapsedTime * 0.05;

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      if (currentMount) {
        camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
      }
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
      geometry.dispose();
      blobMaterial.dispose();
      floorMaterial.dispose();
    };
  }, []);

  return <div ref={mountRef} className="h-full w-full" />;
};

export default ThreeScene;
