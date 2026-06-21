// Setup Three.js Scene for the "South Cliff" elegant background effect
const container = document.getElementById('webgl-container');
const scene = new THREE.Scene();

// Setup Camera
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 20;

// Setup Renderer with alpha for transparent background
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // optimize performance
container.appendChild(renderer.domElement);

// Lighting - Soft clinical/elegant lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(10, 20, 10);
scene.add(directionalLight);

const pointLight1 = new THREE.PointLight(0x0d9488, 1, 100); // Teal light
pointLight1.position.set(-10, 10, 5);
scene.add(pointLight1);

const pointLight2 = new THREE.PointLight(0xe11d48, 0.5, 100); // Soft Rose light
pointLight2.position.set(10, -10, 5);
scene.add(pointLight2);

// Create soft, abstract, pearl-like geometries
const objects = [];

// High quality physical material for a glossy, premium look
const material = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.1,
    roughness: 0.2,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    transparent: true,
    opacity: 0.85
});

// 1. Icosahedron (Tech/Data feel)
const geo1 = new THREE.IcosahedronGeometry(4, 2); // Radius 4, Detail 2 (makes it rounder)
const mesh1 = new THREE.Mesh(geo1, material);
mesh1.position.set(12, 5, -5);
scene.add(mesh1);
objects.push({ mesh: mesh1, floatSpeed: 0.002, rotSpeed: 0.001, baseY: 5 });

// 2. Torus (Connectivity/IoT)
const geo2 = new THREE.TorusGeometry(3.5, 1.2, 32, 64);
const mesh2 = new THREE.Mesh(geo2, material);
mesh2.position.set(-14, -4, -8);
mesh2.rotation.x = Math.PI / 3;
scene.add(mesh2);
objects.push({ mesh: mesh2, floatSpeed: 0.003, rotSpeed: -0.002, baseY: -4 });

// 3. Sphere (Core/Foundation)
const geo3 = new THREE.SphereGeometry(2.5, 64, 64);
const mesh3 = new THREE.Mesh(geo3, material);
mesh3.position.set(8, -10, 0);
scene.add(mesh3);
objects.push({ mesh: mesh3, floatSpeed: 0.0015, rotSpeed: 0.003, baseY: -10 });

// 4. Another smooth shape
const geo4 = new THREE.IcosahedronGeometry(2, 4);
const mesh4 = new THREE.Mesh(geo4, material);
mesh4.position.set(-8, 12, -10);
scene.add(mesh4);
objects.push({ mesh: mesh4, floatSpeed: 0.0025, rotSpeed: -0.0015, baseY: 12 });

// Mouse interaction variables
let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;
const windowHalfX = window.innerWidth / 2;
const windowHalfY = window.innerHeight / 2;

document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX - windowHalfX) * 0.005;
    mouseY = (event.clientY - windowHalfY) * 0.005;
});

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    const time = clock.getElapsedTime();

    // Smoothly move camera based on mouse
    targetX = mouseX * 2;
    targetY = mouseY * 2;
    camera.position.x += (targetX - camera.position.x) * 0.02;
    camera.position.y += (-targetY - camera.position.y) * 0.02;
    camera.lookAt(scene.position);

    // Animate objects floating and rotating
    objects.forEach((obj, index) => {
        obj.mesh.rotation.x += obj.rotSpeed;
        obj.mesh.rotation.y += obj.rotSpeed;
        
        // Gentle floating up and down using Sine wave
        obj.mesh.position.y = obj.baseY + Math.sin(time * 0.5 + index) * 1.5;
    });

    renderer.render(scene, camera);
}

// Start animation loop once window loads
window.onload = function() {
    animate();
};

// Handle Window Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Parallax effect on scroll for 3D elements
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    objects.forEach((obj, index) => {
        // Move objects slightly up as we scroll down to create depth
        obj.mesh.position.y = obj.baseY + Math.sin(clock.getElapsedTime() * 0.5 + index) * 1.5 + (scrollY * 0.005 * (index % 2 === 0 ? 1 : -1));
    });
});

// Scroll Reveal Logic using Intersection Observer
const revealElements = document.querySelectorAll('.reveal');

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Stop observing once revealed
    });
}, revealOptions);

revealElements.forEach(el => {
    revealOnScroll.observe(el);
});

// Sleek Minimal Dot Cursor Logic
const cursorDot = document.getElementById('cursor-dot');

document.addEventListener('mousemove', (e) => {
    // Update cursor position using translate3d for hardware-accelerated smooth performance
    cursorDot.style.transform = `translate3d(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%), 0)`;
});

// Add subtle hover effects for interactive elements
const interactiveElements = document.querySelectorAll('a, button, .glass-card');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => cursorDot.classList.add('hover-state'));
    el.addEventListener('mouseleave', () => cursorDot.classList.remove('hover-state'));
});

// Dark Mode Toggle Logic
const themeToggleBtn = document.getElementById('theme-toggle');
const darkIcon = document.getElementById('theme-toggle-dark-icon');
const lightIcon = document.getElementById('theme-toggle-light-icon');

if (themeToggleBtn) {
    if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        lightIcon.classList.remove('hidden');
    } else {
        darkIcon.classList.remove('hidden');
    }

    themeToggleBtn.addEventListener('click', function() {
        darkIcon.classList.toggle('hidden');
        lightIcon.classList.toggle('hidden');

        if (localStorage.getItem('color-theme')) {
            if (localStorage.getItem('color-theme') === 'light') {
                document.documentElement.classList.add('dark');
                localStorage.setItem('color-theme', 'dark');
            } else {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('color-theme', 'light');
            }
        } else {
            if (document.documentElement.classList.contains('dark')) {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('color-theme', 'light');
            } else {
                document.documentElement.classList.add('dark');
                localStorage.setItem('color-theme', 'dark');
            }
        }
    });
}
