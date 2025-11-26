"use client";
import { useEffect } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
export default function MouseCube() {
  useEffect(() => {
    const canvas = document.querySelector("canvas.theejs");
    if (!canvas) return;
    const scene = new THREE.Scene();
    console.log("Three.js scene initialized:", scene);
    const cubegeometry = new THREE.BoxGeometry(1, 1, 1);
    const cubeMaterial = new THREE.MeshBasicMaterial({ color: "red" });
    const cubeMesh = new THREE.Mesh(cubegeometry, cubeMaterial);
    // cubeMesh.position.set(0.5, 0.5, 0);
    // cubeMesh.rotation.set(0.4, 0.4, 0);
    scene.add(cubeMesh);
    const camera = new THREE.PerspectiveCamera(
      35,
      window.innerWidth / window.innerHeight,
      0.1,
      200
    );
    camera.position.z = 5;
    const renderer = new THREE.WebGLRenderer({ canvas: canvas! });
    renderer.setSize(window.innerWidth, window.innerHeight);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.autoRotate = false;
    const renderloop = () => {
      controls.update();
      renderer.render(scene, camera);
      window.requestAnimationFrame(renderloop);
    };
    renderloop();

    // renderer.render(scene, camera);
  }, []);
  return <canvas className="theejs"></canvas>;
}
