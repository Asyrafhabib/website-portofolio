// webgl.js - Three.js Synthwave Neon Grid

document.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById('webgl-canvas');
    if (!canvas) return;

    // Scene Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020202, 0.03); // Dark fog to hide the horizon
    
    // Camera Setup
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 5, 20); // Elevated looking down slightly

    // Renderer Setup
    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Synthwave Grid (Moving Floor)
    const gridGeometry = new THREE.PlaneGeometry(200, 200, 60, 60);
    
    // Displace vertices to create retro terrain/mountains (optional, but cool)
    const positions = gridGeometry.attributes.position;
    for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i);
        const y = positions.getY(i);
        // Only raise edges, keep center flat for the "road"
        if (Math.abs(x) > 10) {
            const z = Math.random() * (Math.abs(x) * 0.2); // Procedural mountains
            positions.setZ(i, z);
        }
    }
    gridGeometry.computeVertexNormals();

    const gridMaterial = new THREE.MeshBasicMaterial({
        color: 0xff00ff, // Magenta
        wireframe: true,
        transparent: true,
        opacity: 0.3
    });
    
    const gridMesh = new THREE.Mesh(gridGeometry, gridMaterial);
    gridMesh.rotation.x = -Math.PI / 2;
    gridMesh.position.y = -5;
    scene.add(gridMesh);

    // Cyan glowing lines floating above
    const cyanGridMaterial = new THREE.MeshBasicMaterial({
        color: 0x00ffff, // Cyan
        wireframe: true,
        transparent: true,
        opacity: 0.1
    });
    const cyanGridMesh = new THREE.Mesh(gridGeometry, cyanGridMaterial);
    cyanGridMesh.rotation.x = -Math.PI / 2;
    cyanGridMesh.position.y = -3;
    scene.add(cyanGridMesh);

    // Mouse Interaction
    let mouseX = 0;
    const windowHalfX = window.innerWidth / 2;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX - windowHalfX) * 0.01;
    });

    // Scroll Interaction
    let scrollY = window.scrollY;
    window.addEventListener('scroll', () => {
        scrollY = window.scrollY;
    });

    // Animation Loop
    const clock = new THREE.Clock();

    const tick = () => {
        const elapsedTime = clock.getElapsedTime();

        // Move grid towards camera (infinite loop effect)
        // Texture coordinates would be easier, but with geometry we just move and snap back
        gridMesh.position.z = (elapsedTime * 15) % 10;
        cyanGridMesh.position.z = (elapsedTime * 10) % 10;

        // Camera sway based on mouse (driving feeling)
        camera.position.x += (mouseX - camera.position.x) * 0.05;
        camera.lookAt(0, 0, 0);
        
        // Tilt camera down on scroll
        camera.position.y = 5 + (scrollY * 0.01);

        // Render
        renderer.render(scene, camera);

        window.requestAnimationFrame(tick);
    }

    tick();

    // Resize Handler
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });
});
