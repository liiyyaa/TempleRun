// Set up the scene, camera, and renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Create the player
const playerGeometry = new THREE.BoxGeometry(1, 1, 1);
const playerMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const player = new THREE.Mesh(playerGeometry, playerMaterial);
scene.add(player);

// Create the ground
const groundGeometry = new THREE.PlaneGeometry(10, 100);
const groundMaterial = new THREE.MeshBasicMaterial({ color: 0x808080, side: THREE.DoubleSide });
const ground = new THREE.Mesh(groundGeometry, groundMaterial);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.5;
scene.add(ground);

// Set the camera position
camera.position.z = 5;
camera.position.y = 2;

// Handle keyboard input
document.addEventListener('keydown', (event) => {
    if (event.key === 'a') {
        player.position.x -= 0.1;
    }
    if (event.key === 'd') {
        player.position.x += 0.1;
    }
});

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    // Move the player forward
    player.position.z -= 0.1;

    // Move the camera with the player
    camera.position.z -= 0.1;

    renderer.render(scene, camera);
}

animate();
