'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

interface IconSceneProps {
  shape: 'lightbulb' | 'target' | 'barchart' | 'search' | 'briefcase' | 'file' | 'calendar' | 'integrity' | 'empathy' | 'excellence';
}

const IconScene: React.FC<IconSceneProps> = ({ shape }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 3.5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    currentMount.appendChild(renderer.domElement);

    const primaryColor = new THREE.Color("hsl(16, 100%, 50%)"); // Vibrant Orange
    const accentColor = new THREE.Color("hsl(190, 100%, 50%)"); // Vibrant Cyan

    const material = new THREE.MeshStandardMaterial({
      color: primaryColor,
      roughness: 0.1,
      metalness: 0.9,
      envMapIntensity: 1.5,
      flatShading: true,
      normalScale: new THREE.Vector2(0.5, 0.5),
    });
    
    const materialAccent = new THREE.MeshStandardMaterial({
        color: accentColor,
        roughness: 0.2,
        metalness: 0.7,
        envMapIntensity: 1.2,
        flatShading: true,
      });

    let object: THREE.Group = new THREE.Group();
    object.castShadow = true;
    object.receiveShadow = true;

    switch (shape) {
      case 'lightbulb':
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.8, 32, 32), material);
        bulb.castShadow = true;
        const base = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.5, 32), materialAccent);
        base.position.y = -1;
        base.castShadow = true;
        object.add(bulb, base);
        break;
      case 'target':
        for (let i = 1; i <= 3; i++) {
          const ring = new THREE.Mesh(
            new THREE.TorusGeometry(i * 0.4, 0.15, 16, 100),
            i % 2 === 0 ? material : materialAccent
          );
          ring.rotation.x = Math.PI / 2;
          ring.castShadow = true;
          object.add(ring);
        }
        break;
      case 'barchart':
        const bar1 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 2, 0.5), material);
        bar1.position.x = -0.7;
        bar1.position.y = -0.2;
        bar1.castShadow = true;
        const bar2 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.5, 0.5), materialAccent);
        bar2.position.y = -0.5;
        bar2.castShadow = true;
        const bar3 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1, 0.5), material);
        bar3.position.x = 0.7;
        bar3.position.y = -0.7;
        bar3.castShadow = true;
        object.add(bar1, bar2, bar3);
        break;
      case 'search':
        const searchRing = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.15, 16, 100), material);
        searchRing.castShadow = true;
        const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 1, 32), material);
        handle.position.set(-0.8, -0.8, 0);
        handle.rotation.z = -Math.PI / 4;
        handle.castShadow = true;
        object.add(searchRing, handle);
        break;
       case 'briefcase':
        const body = new THREE.Mesh(new THREE.BoxGeometry(2, 1.5, 0.6), material);
        body.castShadow = true;
        const handleBriefcase = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.1, 16, 100), materialAccent);
        handleBriefcase.position.y = 0.8;
        handleBriefcase.scale.y = 0.6;
        handleBriefcase.castShadow = true;
        object.add(body, handleBriefcase);
        break;
       case 'file':
        const page = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2), material);
        page.castShadow = true;
        const corner = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([
            new THREE.Vector2(0, 0),
            new THREE.Vector2(0.5, 0),
            new THREE.Vector2(0, 0.5)
        ])), materialAccent);
        corner.position.set(0.25, 0.5, 0.01);
        object.add(page);
        break;
       case 'calendar':
        const calBody = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 0.3), material);
        calBody.castShadow = true;
        const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.08, 16, 100), materialAccent);
        ring1.position.set(-0.5, 0.8, 0.15);
        ring1.castShadow = true;
        const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.08, 16, 100), materialAccent);
        ring2.position.set(0.5, 0.8, 0.15);
        ring2.castShadow = true;
        object.add(calBody, ring1, ring2);
        break;
      case 'integrity':
        const shield = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([
            new THREE.Vector2(-0.8, 1),
            new THREE.Vector2(0.8, 1),
            new THREE.Vector2(0.8, -0.5),
            new THREE.Vector2(0, -1),
            new THREE.Vector2(-0.8, -0.5),
        ])), material);
        shield.castShadow = true;
        const check = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.08, 16, 100), materialAccent);
        check.scale.set(1, 0.5, 1);
        check.rotation.z = -Math.PI / 4;
        check.position.y = 0.1;
        shield.add(check);
        object.add(shield);
        break;
      case 'empathy':
        const heartShape = new THREE.Shape();
        heartShape.moveTo(0.25, 0.25);
        heartShape.bezierCurveTo(0.25, 0.25, 0.2, 0, 0, 0);
        heartShape.bezierCurveTo(-0.3, 0, -0.3, 0.35, -0.3, 0.35);
        heartShape.bezierCurveTo(-0.3, 0.55, -0.1, 0.77, 0.25, 0.95);
        heartShape.bezierCurveTo(0.6, 0.77, 0.8, 0.55, 0.8, 0.35);
        heartShape.bezierCurveTo(0.8, 0.35, 0.8, 0, 0.5, 0);
        heartShape.bezierCurveTo(0.35, 0, 0.25, 0.25, 0.25, 0.25);
        const heart = new THREE.Mesh(new THREE.ExtrudeGeometry(heartShape, { depth: 0.2, bevelEnabled: true }), material);
        heart.scale.set(1.5, 1.5, 1.5);
        heart.position.set(-0.5, -0.5, 0);
        heart.castShadow = true;
        object.add(heart);
        break;
      case 'excellence':
        const trophyBase = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.2, 32), materialAccent);
        trophyBase.position.y = -0.9;
        const trophyStem = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.8, 32), material);
        trophyStem.position.y = -0.4;
        const trophyCup = new THREE.Mesh(new THREE.SphereGeometry(0.6, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2), material);
        trophyCup.position.y = 0.2;
        trophyCup.rotation.x = Math.PI;
        object.add(trophyBase, trophyStem, trophyCup);
        break;
    }
    scene.add(object);
    
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 2.5);
    directionalLight.position.set(5, 10, 7.5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 1024;
    directionalLight.shadow.mapSize.height = 1024;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 50;
    scene.add(directionalLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 2.5;
    
    const animate = () => {
      controls.update();
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (currentMount) {
        camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
      scene.traverse(child => {
          if (child instanceof THREE.Mesh) {
              child.geometry.dispose();
              if (Array.isArray(child.material)) {
                child.material.forEach(m => m.dispose());
              } else {
                child.material.dispose();
              }
          }
      });
    };
  }, [shape]);

  return <div ref={mountRef} className="h-full w-full" />;
};

export default IconScene;
