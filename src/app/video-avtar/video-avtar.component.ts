import { Component, ElementRef, ViewChild, OnInit, AfterViewInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import * as THREE from 'three';
import { GLTFLoader } from 'three-stdlib';

@Component({
  selector: 'app-video-avtar',
  standalone: true, // ✅ IMPORTANT
  imports: [FormsModule],
  templateUrl: './video-avtar.component.html',
  styleUrls: ['./video-avtar.component.css'] // ✅ fix (styleUrls)
})
export class VideoAvtarComponent implements AfterViewInit {

  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef;

  scene!: THREE.Scene;
  camera!: THREE.PerspectiveCamera;
  renderer!: THREE.WebGLRenderer;
  avatar: any;

  text: string = "Hello, I am your AI assistant";

  ngAfterViewInit() {
    this.initThree();
    this.loadModel();
    this.animate();
  }

  initThree() {
    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(
      35,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );

    // FIX: Proper camera position (face visible)
    // this.camera.position.set(0, 1.4, 2);
    this.camera.position.set(0, 1.6, 1.5);
    this.camera.position.set(0, 1.6, 2);
    this.camera.lookAt(0, 1.4, 0);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvasRef.nativeElement,
      antialias: true
    });

    this.renderer.setSize(window.innerWidth, window.innerHeight);

    // LIGHTS (important - fixes blank avatar)
    const light1 = new THREE.DirectionalLight(0xffffff, 1);
    light1.position.set(0, 2, 2);
    this.scene.add(light1);

    const light2 = new THREE.AmbientLight(0xffffff, 1);
    this.scene.add(light2);
  }

  loadModel() {
    const loader = new GLTFLoader();

    loader.load('assets/model.glb', (gltf: any) => {
      this.avatar = gltf.scene;

      // Center model
      // this.avatar.position.set(0, -1.4, 0);
      this.avatar.scale.set(1.5, 1.5, 1.5);   // increase size
      this.avatar.position.set(0, -0.9, 0);   // bring into view


      this.scene.add(this.avatar);
    });
  }

  animate = () => {
    requestAnimationFrame(this.animate);
    this.renderer.render(this.scene, this.camera);
  };

  // 🎤 TEXT TO SPEECH
  speak() {
    const speech = new SpeechSynthesisUtterance(this.text);

    // Female voice selection
    const voices = speechSynthesis.getVoices();
    speech.voice = voices.find(v => v.name.toLowerCase().includes('female')) || voices[0];

    speech.rate = 1;
    speech.pitch = 1;

    speech.onstart = () => {
      this.startLipSync();
    };

    speech.onend = () => {
      this.stopLipSync();
    };

    speechSynthesis.speak(speech);
  }

  // 👄 BASIC LIP SYNC (mock animation)
  startLipSync() {
    if (!this.avatar) return;

    this.avatar.traverse((child: any) => {
      if (child.morphTargetInfluences) {
        let i = 0;

        const interval = setInterval(() => {
          child.morphTargetInfluences[0] = Math.random(); // simulate mouth open

          i++;
          if (i > 50) clearInterval(interval);
        }, 100);
      }
    });
  }

  stopLipSync() {
    if (!this.avatar) return;

    this.avatar.traverse((child: any) => {
      if (child.morphTargetInfluences) {
        child.morphTargetInfluences[0] = 0;
      }
    });
  }
}