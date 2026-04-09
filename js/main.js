// js/main.js
import { createParticles, animateParticles, setInfluence } from "./particles.js"
import { initHandTracking } from "./handTracking.js"
import { initUI } from "./ui.js"

const scene = new THREE.Scene()
scene.fog = new THREE.FogExp2(0x000000, 0.12)

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
camera.position.z = 5

const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)

const particleSystem = createParticles(scene)

// pass particleSystem and setter
initHandTracking(particleSystem, setInfluence)
initUI()

function animate() {
    requestAnimationFrame(animate)
    animateParticles()
    renderer.render(scene, camera)
}

animate()

window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
})