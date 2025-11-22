/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable default-case */
import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import emailjs from 'emailjs-com';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [sendStatus, setSendStatus] = useState('');
  const canvasRef = useRef(null);

  const startDate = new Date("2024-12-01");


  useEffect(() => {
    if (!canvasRef.current) return;

    // Initialize EmailJS
    emailjs.init("g6McID-8XhFUhgCaL");

    // Cosmic-themed scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a1a); // Dark cosmic background
    scene.fog = new THREE.FogExp2(0x0a0a1a, 0.003);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 2, 8);

    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current, 
      antialias: true, 
      alpha: false 
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Cosmic lighting
    const ambientLight = new THREE.AmbientLight(0x404060, 0.3);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    // Nebula lights
    const nebulaLight1 = new THREE.PointLight(0x4f46e5, 3, 50);
    nebulaLight1.position.set(15, 5, 10);
    scene.add(nebulaLight1);

    const nebulaLight2 = new THREE.PointLight(0x06b6d4, 3, 50);
    nebulaLight2.position.set(-10, -5, -15);
    scene.add(nebulaLight2);

    const nebulaLight3 = new THREE.PointLight(0x8b5cf6, 3, 50);
    nebulaLight3.position.set(5, -10, 8);
    scene.add(nebulaLight3);

    // Stars background
    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 5000;
    const starsPositions = new Float32Array(starsCount * 3);

    for (let i = 0; i < starsCount * 3; i += 3) {
      starsPositions[i] = (Math.random() - 0.5) * 200;
      starsPositions[i + 1] = (Math.random() - 0.5) * 200;
      starsPositions[i + 2] = (Math.random() - 0.5) * 200;
    }

    starsGeometry.setAttribute('position', new THREE.BufferAttribute(starsPositions, 3));
    const starsMaterial = new THREE.PointsMaterial({
      size: 0.1,
      color: 0xffffff,
      transparent: true,
      opacity: 0.8,
    });
    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);

    // Tech logos in cosmic space
    const techLogos = [];
    const logoData = [
      { name: 'react', color: 0x61dafb, size: 1.5 },
      { name: 'js', color: 0xf7df1e, size: 1.2 },
      { name: 'html', color: 0xe34f26, size: 1.3 },
      { name: 'css', color: 0x1572b6, size: 1.3 },
      { name: 'bootstrap', color: 0x7952b3, size: 1.4 },
      { name: 'node', color: 0x68a063, size: 1.5 },
      { name: 'python', color: 0x3776ab, size: 1.6 },
      { name: 'git', color: 0xf05032, size: 1.2 }
    ];

    // Create tech logo geometries
    logoData.forEach((logo, index) => {
      let geometry;
      let group = new THREE.Group();

      switch(logo.name) {
        case 'react':
          // React logo - three orbiting ellipses
          for (let i = 0; i < 3; i++) {
            const ellipse = new THREE.TorusGeometry(logo.size, 0.1, 8, 32);
            const material = new THREE.MeshStandardMaterial({
              color: logo.color,
              emissive: logo.color,
              emissiveIntensity: 0.3,
              metalness: 0.8,
              roughness: 0.2
            });
            const ring = new THREE.Mesh(ellipse, material);
            ring.rotation.x = Math.PI / 2;
            ring.rotation.y = (i * Math.PI * 2) / 3;
            group.add(ring);
          }
          // Central sphere
          const sphere = new THREE.SphereGeometry(0.3, 16, 16);
          const sphereMaterial = new THREE.MeshStandardMaterial({
            color: logo.color,
            emissive: logo.color,
            emissiveIntensity: 0.5
          });
          const center = new THREE.Mesh(sphere, sphereMaterial);
          group.add(center);
          break;

        case 'js':
          // JavaScript hexagon
          geometry = new THREE.OctahedronGeometry(logo.size, 0);
          break;

        case 'html':
          // HTML cube
          geometry = new THREE.BoxGeometry(logo.size, logo.size, logo.size);
          break;

        case 'css':
          // CSS pyramid
          geometry = new THREE.ConeGeometry(logo.size, logo.size * 1.5, 4);
          break;

        case 'bootstrap':
          // Bootstrap "B" - represented as a box with cutout
          geometry = new THREE.BoxGeometry(logo.size, logo.size * 1.2, 0.3);
          break;

        case 'node':
          geometry = new THREE.SphereGeometry(logo.size, 16, 16);
          break;

        case 'python':
          // Python snake-like shape
          const curve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0, 0, 0),
            new THREE.Vector3(logo.size * 0.5, logo.size * 0.3, 0),
            new THREE.Vector3(logo.size, 0, 0),
            new THREE.Vector3(logo.size * 0.5, -logo.size * 0.3, 0),
            new THREE.Vector3(0, 0, 0)
          ]);
          geometry = new THREE.TubeGeometry(curve, 20, 0.2, 8, false);
          break;

        case 'git':
          // Git branches
          geometry = new THREE.TorusKnotGeometry(logo.size * 0.8, 0.1, 64, 8, 2, 3);
          break;
      }

      if (geometry && logo.name !== 'react') {
        const material = new THREE.MeshStandardMaterial({
          color: logo.color,
          emissive: logo.color,
          emissiveIntensity: 0.3,
          metalness: 0.8,
          roughness: 0.2,
          transparent: true,
          opacity: 0.9
        });
        const mesh = new THREE.Mesh(geometry, material);
        group.add(mesh);
      }

      // Position in cosmic arrangement
      const angle = (index / logoData.length) * Math.PI * 2;
      const radius = 12 + Math.random() * 8;
      group.position.set(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 10,
        Math.sin(angle) * radius
      );

      group.userData = {
        rotationSpeed: Math.random() * 0.02 + 0.01,
        orbitSpeed: Math.random() * 0.005 + 0.002,
        originalPosition: group.position.clone(),
        floatSpeed: Math.random() * 0.02 + 0.01
      };

      scene.add(group);
      techLogos.push(group);
    });

    // Floating asteroids/tech debris
    const asteroids = [];
    for (let i = 0; i < 50; i++) {
      const size = Math.random() * 0.5 + 0.1;
      const geometry = new THREE.DodecahedronGeometry(size, 0);
      const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color().setHSL(Math.random() * 0.1 + 0.5, 0.7, 0.4),
        metalness: 0.7,
        roughness: 0.3,
        transparent: true,
        opacity: 0.8
      });

      const asteroid = new THREE.Mesh(geometry, material);
      asteroid.position.set(
        (Math.random() - 0.5) * 60,
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 60
      );
      asteroid.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      
      asteroid.userData = {
        rotationSpeed: Math.random() * 0.02 + 0.005,
        floatSpeed: Math.random() * 0.01 + 0.005
      };
      
      scene.add(asteroid);
      asteroids.push(asteroid);
    }

    // Binary code particles (distant stars)
    const binaryParticlesGeo = new THREE.BufferGeometry();
    const binaryCount = 3000;
    const binaryPosArray = new Float32Array(binaryCount * 3);

    for (let i = 0; i < binaryCount * 3; i += 3) {
      binaryPosArray[i] = (Math.random() - 0.5) * 150;
      binaryPosArray[i + 1] = (Math.random() - 0.5) * 150;
      binaryPosArray[i + 2] = (Math.random() - 0.5) * 150;
    }

    binaryParticlesGeo.setAttribute('position', new THREE.BufferAttribute(binaryPosArray, 3));
    const binaryParticlesMat = new THREE.PointsMaterial({
      size: 0.05,
      color: 0x4f46e5,
      transparent: true,
      opacity: 0.4,
    });
    const binaryParticles = new THREE.Points(binaryParticlesGeo, binaryParticlesMat);
    scene.add(binaryParticles);

    // Section-specific cosmic objects
    const sectionObjects = { home: [], about: [], skills: [], projects: [], contact: [] };

    // Home: Cosmic Gateway
    const cosmicGateway = new THREE.Group();
    const ringGeometry = new THREE.TorusGeometry(4, 0.3, 16, 100);
    const ringMaterial = new THREE.MeshStandardMaterial({
      color: 0x4f46e5,
      emissive: 0x4f46e5,
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 0.8
    });

    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.x = Math.PI / 2;
      ring.scale.setScalar(1 + i * 0.3);
      cosmicGateway.add(ring);
    }

    // Energy core
    const coreGeometry = new THREE.SphereGeometry(1, 32, 32);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.6
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    cosmicGateway.add(core);

    sectionObjects.home.push(cosmicGateway);
    scene.add(cosmicGateway);

    // About: Data Constellation
    const constellation = new THREE.Group();
    const nodeCount = 15;
    const constellationNodes = [];

    for (let i = 0; i < nodeCount; i++) {
      const node = new THREE.Mesh(
        new THREE.SphereGeometry(0.2, 8, 8),
        new THREE.MeshStandardMaterial({
          color: 0x10b981,
          emissive: 0x10b981,
          emissiveIntensity: 0.5
        })
      );
      
      node.position.set(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 8
      );
      
      constellation.add(node);
      constellationNodes.push(node);
    }

    // Create constellation lines
    constellationNodes.forEach((node, i) => {
      for (let j = i + 1; j < constellationNodes.length; j++) {
        if (Math.random() > 0.7) {
          const lineGeometry = new THREE.BufferGeometry().setFromPoints([
            node.position,
            constellationNodes[j].position
          ]);
          const line = new THREE.Line(
            lineGeometry,
            new THREE.LineBasicMaterial({
              color: 0x10b981,
              transparent: true,
              opacity: 0.3
            })
          );
          constellation.add(line);
        }
      }
    });
    constellation.visible = false;
    sectionObjects.about.push(constellation);
    scene.add(constellation);

    // Skills: Orbiting Tech Planets
    const skillsOrbits = new THREE.Group();
    const centralOrb = new THREE.Mesh(
      new THREE.SphereGeometry(1.5, 32, 32),
      new THREE.MeshStandardMaterial({
        color: 0x8b5cf6,
        emissive: 0x8b5cf6,
        emissiveIntensity: 0.3
      })
    );
    skillsOrbits.add(centralOrb);

    // Orbiting skill planets
    const skillPlanets = [
      { color: 0x61dafb, size: 0.4, distance: 4 }, // React
      { color: 0xf7df1e, size: 0.3, distance: 5 }, // JS
      { color: 0xe34f26, size: 0.35, distance: 6 }, // HTML
      { color: 0x1572b6, size: 0.35, distance: 7 }  // CSS
    ];

    skillPlanets.forEach((planet, i) => {
      const planetMesh = new THREE.Mesh(
        new THREE.SphereGeometry(planet.size, 16, 16),
        new THREE.MeshStandardMaterial({
          color: planet.color,
          emissive: planet.color,
          emissiveIntensity: 0.4
        })
      );
      planetMesh.userData = { angle: (i / skillPlanets.length) * Math.PI * 2 };
      skillsOrbits.add(planetMesh);
    });
    skillsOrbits.visible = false;
    sectionObjects.skills.push(skillsOrbits);
    scene.add(skillsOrbits);

    // Projects: Holographic Displays in Space
    const spaceDisplays = new THREE.Group();
    
    for (let i = 0; i < 4; i++) {
      const display = new THREE.Mesh(
        new THREE.PlaneGeometry(4, 2.5),
        new THREE.MeshBasicMaterial({
          color: 0x4f46e5,
          transparent: true,
          opacity: 0.2,
          side: THREE.DoubleSide
        })
      );
      
      const angle = (i / 4) * Math.PI * 2;
      const radius = 8;
      display.position.set(
        Math.cos(angle) * radius,
        (i % 2) * 3 - 1.5,
        Math.sin(angle) * radius
      );
      display.rotation.y = angle;
      
      spaceDisplays.add(display);
    }
    spaceDisplays.visible = false;
    sectionObjects.projects.push(spaceDisplays);
    scene.add(spaceDisplays);

    // Contact: Quantum Network
    const quantumNetwork = new THREE.Group();
    const quantumNodes = [];

    for (let i = 0; i < 10; i++) {
      const node = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.3, 0),
        new THREE.MeshStandardMaterial({
          color: 0xec4899,
          emissive: 0xec4899,
          emissiveIntensity: 0.6
        })
      );
      
      node.position.set(
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 12
      );
      
      quantumNetwork.add(node);
      quantumNodes.push(node);
    }

    // Quantum entanglement lines
    quantumNodes.forEach((node, i) => {
      for (let j = i + 1; j < quantumNodes.length; j++) {
        if (Math.random() > 0.8) {
          const lineGeometry = new THREE.BufferGeometry().setFromPoints([
            node.position,
            quantumNodes[j].position
          ]);
          const line = new THREE.Line(
            lineGeometry,
            new THREE.LineBasicMaterial({
              color: 0xec4899,
              transparent: true,
              opacity: 0.4
            })
          );
          quantumNetwork.add(line);
        }
      }
    });
    quantumNetwork.visible = false;
    sectionObjects.contact.push(quantumNetwork);
    scene.add(quantumNetwork);

    // Mouse interaction
    let mouseX = 0, mouseY = 0;
    const handleMouse = (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouse);

    const clock = new THREE.Clock();
    const animate = () => {
      const elapsed = clock.getElapsedTime();

      // Animate tech logos
      techLogos.forEach((logo, i) => {
        logo.rotation.y += logo.userData.rotationSpeed;
        logo.rotation.x += logo.userData.rotationSpeed * 0.7;
        
        // Orbital motion around center
        const angle = elapsed * logo.userData.orbitSpeed + (i / techLogos.length) * Math.PI * 2;
        logo.position.x = logo.userData.originalPosition.x * Math.cos(angle);
        logo.position.z = logo.userData.originalPosition.z * Math.sin(angle);
        logo.position.y += Math.sin(elapsed * logo.userData.floatSpeed + i) * 0.02;
      });

      // Animate asteroids
      asteroids.forEach((asteroid, i) => {
        asteroid.rotation.x += asteroid.userData.rotationSpeed;
        asteroid.rotation.y += asteroid.userData.rotationSpeed * 1.3;
        asteroid.position.y += Math.sin(elapsed * asteroid.userData.floatSpeed + i) * 0.01;
      });

      // Animate stars and particles
      stars.rotation.y = elapsed * 0.001;
      binaryParticles.rotation.y = elapsed * 0.005;

      // Animate nebula lights
      nebulaLight1.intensity = 3 + Math.sin(elapsed * 1.2) * 1;
      nebulaLight2.intensity = 3 + Math.sin(elapsed * 1.2 + 2) * 1;
      nebulaLight3.intensity = 3 + Math.sin(elapsed * 1.2 + 4) * 1;

      // Section-specific animations
      if (activeSection === 'home') {
        cosmicGateway.rotation.y = elapsed * 0.2;
        cosmicGateway.children.forEach((child, i) => {
          if (child.material && child.material.emissive) {
            child.material.emissiveIntensity = 0.3 + Math.sin(elapsed * 2 + i) * 0.2;
          }
        });
      }
      if (activeSection === 'about') {
        constellation.rotation.y = elapsed * 0.1;
        constellation.children.forEach((child, i) => {
          if (child.material && child.material.emissive) {
            child.material.emissiveIntensity = 0.3 + Math.sin(elapsed * 3 + i) * 0.2;
          }
        });
      }
      if (activeSection === 'skills') {
        skillsOrbits.rotation.y = elapsed * 0.15;
        // Animate orbiting planets
        skillsOrbits.children.slice(1).forEach((planet, i) => {
          const planetData = skillPlanets[i];
          planet.position.x = Math.cos(elapsed * 0.5 + planet.userData.angle) * planetData.distance;
          planet.position.z = Math.sin(elapsed * 0.5 + planet.userData.angle) * planetData.distance;
        });
      }
      if (activeSection === 'projects') {
        spaceDisplays.rotation.y = elapsed * 0.1;
        spaceDisplays.children.forEach((display, i) => {
          display.material.opacity = 0.2 + Math.sin(elapsed * 2 + i) * 0.15;
        });
      }
      if (activeSection === 'contact') {
        quantumNetwork.rotation.y = elapsed * 0.12;
        quantumNetwork.children.forEach((child, i) => {
          if (child.material && child.material.emissive) {
            child.material.emissiveIntensity = 0.4 + Math.sin(elapsed * 2.5 + i) * 0.3;
          }
        });
      }

      // Camera movement with mouse
      camera.position.x += (mouseX * 2 - camera.position.x) * 0.05;
      camera.position.y += (mouseY * 2 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    // Intersection Observer for sections
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.6) {
          const id = entry.target.id;
          setActiveSection(id);
          Object.values(sectionObjects).forEach(arr => arr.forEach(obj => obj.visible = false));
          sectionObjects[id]?.forEach(obj => obj.visible = true);
        }
      });
    }, { threshold: 0.6 });

    document.querySelectorAll('section[id]').forEach(sec => observer.observe(sec));

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouse);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
      renderer.dispose();
    };
  }, [activeSection]);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setMenuOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const getExperience = () => {
    const now = new Date();
  
    const diffInMs = now - startDate;
    const years = diffInMs / (1000 * 60 * 60 * 24 * 365.25);
  
    return years.toFixed(1); // 1 decimal, e.g., "1.6"
  };
  

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setSendStatus('');

    try {
      // Replace these with your actual EmailJS service details
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_name: 'Maazu Eache'
      };

      await emailjs.send(
        'service_blj094o', // Replace with your EmailJS service ID
        'template_q3cf106', // Replace with your EmailJS template ID
        templateParams
      );

      setSendStatus('success');
      setFormData({ name: '', email: '', message: '' });
      
      // Reset status after 5 seconds
      setTimeout(() => setSendStatus(''), 5000);
    } catch (error) {
      console.error('Failed to send email:', error);
      setSendStatus('error');
      
      setTimeout(() => setSendStatus(''), 5000);
    } finally {
      setIsSending(false);
    }
  };

  const projects = [
    { 
      title: "Telework Bridge", 
      description: "TeleworkBridge is the freelancing platform where work meets trust. We make freelancing simple, payments secure with Escrow, and connections truly global. Join today and unlock endless opportunities", 
      tech: ["React", "Express", "Node.js", "MongoDB"], 
      image: "/images/telework.png", 
      link: "https://teleworkbridge.com/" 
    },
    { 
      title: "Xlim Connect", 
      description: "Developed a collaborative task management tool with real-time updates and team features.", 
      tech: ["React", "Node.js", "Mongo","Bootstrap"], 
      image: "/images/xlim.jpeg", 
      link: "#" 
    },
    { 
      title: "Mommas Kitchen", 
      description: "Developed a scalable food delivery app with customer ordering, vendor dashboards, and live order tracking.", 
      tech: ["React Native", "API Integration", "Node.js"], 
      image: "/images/kitchen.jpeg", 
      link: "#" 
    }
  ];

  const skills = [
    { 
      category: "Frontend", 
      items: ["React", "JavaScript", "Bootstrap", "HTML5", "CSS3", "React-Native"], 
      icon: "fa-code" 
    },
    { 
      category: "Tools", 
      items: ["Git", "VS Code" , "npm/yarn", "Postman", "Mongo-Compass"], 
      icon: "fa-tools" 
    },
    { 
      category: "Learning", 
      items: ["Node.js", "Express", "MongoDB", "Three.js", "MySQL"], 
      icon: "fa-graduation-cap" 
    }
  ];

  return (
    <div style={{ background: 'linear-gradient(135deg, #0a0a1a 0%, #1a1a2e 100%)', minHeight: '100vh', overflow: 'hidden', color: '#e2e8f0', position: 'relative' }}>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />

      <canvas ref={canvasRef} style={{ position: 'fixed', top: 0, left: 0, zIndex: 1, width: '100%', height: '100%' }} />

      <div style={{ position: 'relative', zIndex: 10 }}>
        {/* Navbar - Updated for dark theme */}
        <nav className="navbar navbar-expand-lg position-fixed w-100" style={{ 
          zIndex: 1000, 
          background: 'rgba(10, 10, 26, 0.95)', 
          backdropFilter: 'blur(20px)', 
          boxShadow: '0 4px 30px rgba(0,0,0,0.3)',
          borderBottom: '1px solid rgba(79,70,229,0.3)'
        }}>
          <div className="container">
            <a className="navbar-brand fw-bold" href="#" style={{ 
              fontSize: '1.8rem', 
              background: 'linear-gradient(135deg, #4f46e5, #06b6d4)',
              WebkitBackgroundClip: 'text', 
              WebkitTextFillColor: 'transparent' 
            }}>
              {"Maazu Eache"}
            </a>
            <button className="navbar-toggler border-0" onClick={() => setMenuOpen(!menuOpen)}>
              <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'} fa-2x`} style={{ color: '#4f46e5' }}></i>
            </button>
            <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
              <ul className="navbar-nav ms-auto gap-4">
                {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
                  <li className="nav-item" key={item}>
                    <a className="nav-link fw-bold" href={`#${item.toLowerCase()}`}
                      onClick={(e) => { e.preventDefault(); scrollToSection(item.toLowerCase()); }}
                      style={{ 
                        color: activeSection === item.toLowerCase() ? '#4f46e5' : '#94a3b8',
                        fontSize: '1.1rem',
                        transition: 'all 0.3s',
                        borderBottom: activeSection === item.toLowerCase() ? '2px solid #4f46e5' : '2px solid transparent'
                      }}>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>

        {/* Hero Section - Updated for dark theme */}
        <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '100px' }}>
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6 mb-5 mb-lg-0 text-center text-lg-start">
                <div style={{ animation: 'fadeInLeft 1.2s ease-out' }}>
                  <div style={{ 
                    width: '320px', height: '320px', borderRadius: '50%', overflow: 'hidden', 
                    margin: '0 auto', border: '8px solid rgba(79, 70, 229, 0.3)', 
                    boxShadow: '0 30px 80px rgba(79, 70, 229, 0.4)',
                    background: 'linear-gradient(135deg, #1a1a2e, #0a0a1a)'
                  }}>
                    <img src="/images/maazu.jpeg" alt="Maazu" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div style={{ animation: 'fadeInRight 1.2s ease-out' }}>
                  <h1 className="display-2 fw-bold mb-4" style={{ 
                    background: 'linear-gradient(135deg, #4f46e5, #06b6d4)', 
                    WebkitBackgroundClip: 'text', 
                    WebkitTextFillColor: 'transparent' 
                  }}>
                    Hi, I'm Maazu
                  </h1>
                  <h2 className="display-6 mb-4" style={{ color: '#cbd5e1' }}>
                    <i className="fas fa-code me-3" style={{ color: '#4f46e5' }}></i>Software Developer
                  </h2>
                  <p
  className="lead mb-5"
  style={{ color: '#94a3b8', fontSize: '1.3rem' }}
>
  Passionate developer with {getExperience()} years of experience 
  crafting beautiful, functional web applications. 
  I transform ideas into elegant digital solutions that users love.
</p>

                  <div className="d-flex gap-4 mb-5 flex-wrap justify-content-center justify-content-lg-start">
                    <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }} 
                       className="btn btn-lg px-5 py-3" style={{ 
                         background: 'linear-gradient(135deg, #4f46e5, #06b6d4)', 
                         border: 'none', 
                         borderRadius: '50px', 
                         fontWeight: 'bold', 
                         color: 'white',
                         boxShadow: '0 15px 40px rgba(79,70,229,0.5)' 
                       }}>
                      View Projects
                    </a>
                    <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} 
                       className="btn btn-lg px-5 py-3" style={{ 
                         background: 'transparent', 
                         border: '2px solid #4f46e5', 
                         borderRadius: '50px', 
                         fontWeight: 'bold', 
                         color: '#4f46e5' 
                       }}>
                      Contact Me
                    </a>
                  </div>
                  <div className="d-flex gap-5 justify-content-center justify-content-lg-start" style={{ fontSize: '2rem' }}>
                    <a href="https://github.com/maazu-eache" target="_blank" rel="noopener noreferrer" style={{ color: '#94a3b8', transition: '0.3s' }} 
                       onMouseOver={e => e.target.style.color = '#4f46e5'} onMouseOut={e => e.target.style.color = '#94a3b8'}>
                      <i className="fab fa-github"></i>
                    </a>
                    <a href="https://www.linkedin.com/in/maazu-eache-9456b4286/" target="_blank" rel="noopener noreferrer" style={{ color: '#94a3b8', transition: '0.3s' }}
                       onMouseOver={e => e.target.style.color = '#06b6d4'} onMouseOut={e => e.target.style.color = '#94a3b8'}>
                      <i className="fab fa-linkedin"></i>
                    </a>
                    <a href="mailto:maazueache@gmail.com" style={{ color: '#94a3b8', transition: '0.3s' }}
                       onMouseOver={e => e.target.style.color = '#10b981'} onMouseOut={e => e.target.style.color = '#94a3b8'}>
                      <i className="fas fa-envelope"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section - Updated for dark theme */}
        <section id="about" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '100px 0' }}>
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="display-4 fw-bold mb-3" style={{ 
                background: 'linear-gradient(135deg, #06b6d4, #4f46e5)', 
                WebkitBackgroundClip: 'text', 
                WebkitTextFillColor: 'transparent' 
              }}>
                About Me
              </h2>
              <div style={{ width: '120px', height: '5px', background: 'linear-gradient(135deg, #06b6d4, #4f46e5)', margin: '0 auto', borderRadius: '3px' }}></div>
            </div>
            <div className="row g-5">
              <div className="col-lg-5">
                <div className="text-center">
                  <img src="/images/maaz1.jpeg" alt="Working" height='500px' width='auto'
                       style={{ 
                         borderRadius: '20px', 
                         boxShadow: '0 20px 60px rgba(0,0,0,0.3)', 
                         maxWidth: '100%',
                         border: '1px solid rgba(79,70,229,0.3)',
                         filter: 'brightness(0.9) contrast(1.1)'
                       }} />
                       
                </div>
              </div>
              <div className="col-lg-7">
                <div className="p-5" style={{ 
                  background: 'rgba(15, 23, 42, 0.7)', 
                  backdropFilter: 'blur(15px)', 
                  borderRadius: '20px', 
                  border: '1px solid rgba(79,70,229,0.3)',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
                }}>
                  <h3 className="h3 mb-4" style={{ color: '#4f46e5' }}>My Journey</h3>
                  <p className="lead" style={{ color: '#cbd5e1' }}>
                    Started my development journey {getExperience()} years ago, driven by a passion for creating impactful digital experiences. 
                    I've worked on diverse projects ranging from international platforms to interactive dashboards, constantly learning and growing.
                  </p>
                  <h3 className="h3 mb-4 mt-5" style={{ color: '#06b6d4' }}>What I Do</h3>
                  <p className="lead" style={{ color: '#cbd5e1' }}>
                    I specialize in frontend development with React, creating responsive and accessible web applications. 
                    I love working with modern tools and frameworks, and I'm constantly exploring new technologies to enhance my skill set.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section - Updated for dark theme */}
        <section id="skills" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '100px 0' }}>
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="display-4 fw-bold mb-3" style={{ 
                background: 'linear-gradient(135deg, #10b981, #06b6d4)', 
                WebkitBackgroundClip: 'text', 
                WebkitTextFillColor: 'transparent' 
              }}>
                Skills & Tech
              </h2>
              <div style={{ width: '120px', height: '5px', background: 'linear-gradient(135deg, #10b981, #06b6d4)', margin: '0 auto', borderRadius: '3px' }}></div>
            </div>
            <div className="row g-4">
              {skills.map((skillSet, idx) => (
                <div className="col-lg-4" key={idx}>
                  <div className="p-5 h-100 text-center" style={{ 
                    background: 'rgba(15, 23, 42, 0.7)', 
                    backdropFilter: 'blur(15px)', 
                    borderRadius: '20px', 
                    border: '1px solid rgba(79,70,229,0.3)',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                    transition: 'all 0.4s'
                  }}
                  onMouseOver={e => e.currentTarget.style.transform = 'translateY(-15px)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
                    <div className="mb-4">
                      <div style={{ 
                        width: '100px', height: '100px', borderRadius: '50%', 
                        background: 'linear-gradient(135deg, rgba(79,70,229,0.2), rgba(6,182,212,0.2))',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto',
                        border: '2px solid rgba(79,70,229,0.3)'
                      }}>
                        <i className={`fas ${skillSet.icon} fa-3x`} style={{ color: '#4f46e5' }}></i>
                      </div>
                    </div>
                    <h3 className="h4 mb-4" style={{ color: '#e2e8f0' }}>{skillSet.category}</h3>
                    <div className="d-flex flex-wrap gap-2 justify-content-center">
                      {skillSet.items.map((skill, i) => (
                        <span key={i} className="badge px-4 py-2" style={{ 
                          background: 'linear-gradient(135deg, rgba(79,70,229,0.2), rgba(6,182,212,0.2))',
                          color: '#cbd5e1',
                          fontSize: '1rem',
                          borderRadius: '20px',
                          border: '1px solid rgba(79,70,229,0.3)'
                        }}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section - Updated for dark theme */}
        <section id="projects" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '100px 0' }}>
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="display-4 fw-bold mb-3" style={{ 
                background: 'linear-gradient(135deg, #f59e0b, #ef4444)', 
                WebkitBackgroundClip: 'text', 
                WebkitTextFillColor: 'transparent' 
              }}>
                Featured Projects
              </h2>
              <div style={{ width: '120px', height: '5px', background: 'linear-gradient(135deg, #f59e0b, #ef4444)', margin: '0 auto', borderRadius: '3px' }}></div>
            </div>
            <div className="row g-4">
              {projects.map((project, idx) => (
                <div className="col-lg-4" key={idx}>
                  <div className="h-100" style={{ 
                    background: 'rgba(15, 23, 42, 0.7)', 
                    backdropFilter: 'blur(15px)', 
                    borderRadius: '20px', 
                    overflow: 'hidden',
                    border: '1px solid rgba(79,70,229,0.3)',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                    transition: 'all 0.4s'
                  }}
                  onMouseOver={e => e.currentTarget.style.transform = 'translateY(-15px)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
                    <div style={{ height: '250px', overflow: 'hidden' }}>
                      <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: '0.5s', filter: 'brightness(0.8)' }}
                           onMouseOver={e => e.target.style.transform = 'scale(1.1)'}
                           onMouseOut={e => e.target.style.transform = 'scale(1)'} />
                    </div>
                    <div className="p-4">
                      <h3 className="h4 mb-3" style={{ color: '#e2e8f0' }}>{project.title}</h3>
                      <p style={{ color: '#94a3b8' }}>{project.description}</p>
                      <div className="d-flex flex-wrap gap-2 mt-3">
                        {project.tech.map((tech, i) => (
                          <span key={i} className="badge px-3 py-2" style={{ 
                            background: 'rgba(79,70,229,0.2)', 
                            color: '#cbd5e1',
                            border: '1px solid rgba(79,70,229,0.3)'
                          }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section - Updated for dark theme */}
        <section id="contact" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '100px 0' }}>
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="display-4 fw-bold mb-3" style={{ 
                background: 'linear-gradient(135deg, #8b5cf6, #4f46e5)', 
                WebkitBackgroundClip: 'text', 
                WebkitTextFillColor: 'transparent' 
              }}>
                Get In Touch
              </h2>
              <div style={{ width: '120px', height: '5px', background: 'linear-gradient(135deg, #8b5cf6, #4f46e5)', margin: '0 auto', borderRadius: '3px' }}></div>
              <p className="lead mt-4" style={{ color: '#94a3b8' }}>Have a project in mind? Let's work together!</p>
            </div>
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <div className="p-5" style={{ 
                  background: 'rgba(15, 23, 42, 0.7)', 
                  backdropFilter: 'blur(15px)', 
                  borderRadius: '20px', 
                  border: '1px solid rgba(79,70,229,0.3)',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
                }}>
                  {sendStatus === 'success' && (
                    <div className="alert alert-success text-center" role="alert">
                      <i className="fas fa-check-circle me-2"></i>
                      Message sent successfully! I'll get back to you soon.
                    </div>
                  )}
                  {sendStatus === 'error' && (
                    <div className="alert alert-danger text-center" role="alert">
                      <i className="fas fa-exclamation-circle me-2"></i>
                      Failed to send message. Please try again or email me directly.
                    </div>
                  )}
                  <form onSubmit={handleSubmit}>
                    <div className="row g-4">
                      <div className="col-md-6">
                        <input 
                          type="text" 
                          name="name"
                          className="form-control form-control-lg" 
                          placeholder="Your Name" 
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          style={{ 
                            background: 'rgba(15, 23, 42, 0.8)', 
                            border: '1px solid rgba(79,70,229,0.3)', 
                            borderRadius: '15px', 
                            color: '#e2e8f0',
                            fontSize: '1.1rem'
                          }} 
                        />
                      </div>
                      <div className="col-md-6">
                        <input 
                          type="email" 
                          name="email"
                          className="form-control form-control-lg" 
                          placeholder="Your Email" 
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          style={{ 
                            background: 'rgba(15, 23, 42, 0.8)', 
                            border: '1px solid rgba(79,70,229,0.3)', 
                            borderRadius: '15px', 
                            color: '#e2e8f0',
                            fontSize: '1.1rem'
                          }} 
                        />
                      </div>
                      <div className="col-12">
                        <textarea 
                          className="form-control form-control-lg" 
                          rows="6" 
                          placeholder="Your Message" 
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                          style={{ 
                            background: 'rgba(15, 23, 42, 0.8)', 
                            border: '1px solid rgba(79,70,229,0.3)', 
                            borderRadius: '15px', 
                            color: '#e2e8f0',
                            fontSize: '1.1rem'
                          }}
                        ></textarea>
                      </div>
                      <div className="col-12 text-center">
                        <button 
                          type="submit" 
                          className="btn btn-lg px-5 py-3" 
                          disabled={isSending}
                          style={{ 
                            background: 'linear-gradient(135deg, #8b5cf6, #4f46e5)', 
                            border: 'none', 
                            borderRadius: '50px', 
                            fontWeight: 'bold', 
                            fontSize: '1.2rem',
                            color: 'white',
                            boxShadow: '0 15px 40px rgba(139,92,246,0.5)'
                          }}
                        >
                          {isSending ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                              Sending...
                            </>
                          ) : (
                            'Send Message'
                          )}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer - Updated for dark theme */}
        <footer
  className="py-5 text-center"
  style={{
    background: 'rgba(10, 10, 26, 0.95)',
    backdropFilter: 'blur(20px)',
    borderTop: '1px solid rgba(79,70,229,0.3)',
  }}
>
  <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>
    © {new Date().getFullYear()} Maazu Eache. Built with Love
  </p>
</footer>

      </div>

      {/* Floating Contact Button */}
      <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
         className="position-fixed" style={{ bottom: '30px', right: '30px', zIndex: 9999 }}>
        <div style={{
          width: '70px', height: '70px', borderRadius: '50%',
          background: 'linear-gradient(135deg, #8b5cf6, #4f46e5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 20px 40px rgba(139,92,246,0.6)',
          animation: 'pulse 2s infinite',
          border: '2px solid rgba(255,255,255,0.1)'
        }}>
          <i className="fas fa-paper-plane fa-2x text-white"></i>
        </div>
      </a>

      <style jsx>{`
        @keyframes fadeInLeft { from { opacity: 0; transform: translateX(-50px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes fadeInRight { from { opacity: 0; transform: translateX(50px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(139,92,246,0.7); } 70% { box-shadow: 0 0 0 30px rgba(139,92,246,0); } 100% { box-shadow: 0 0 0 0 rgba(139,92,246,0); } }
        html { scroll-behavior: smooth; }
        .form-control:focus { 
          background: rgba(15, 23, 42, 0.9) !important; 
          box-shadow: 0 0 0 0.25rem rgba(79,70,229,0.3) !important; 
          border-color: rgba(79,70,229,0.5) !important;
          color: #e2e8f0 !important;
        }
        .form-control::placeholder {
          color: #94a3b8 !important;
        }
        .btn:hover {
          transform: translateY(-2px);
          transition: all 0.3s ease;
        }
      `}</style>
    </div>
  );
};

export default Portfolio;