import { setShape, targetPositions, PARTICLE_COUNT } from "./shapes.js"
import { setInfluence } from "./particles.js"

let geometry
let particleSystem
let handInfluence = 1

export function setInfluence(value){
handInfluence = value
}

export function createParticles(scene) {

    geometry = new THREE.BufferGeometry()

    const positions = new Float32Array(PARTICLE_COUNT * 3)

    const colors = new Float32Array(PARTICLE_COUNT * 3)

    for (let i = 0; i < PARTICLE_COUNT; i++) {

        positions[i * 3] = (Math.random() - 0.5) * 10
        positions[i * 3 + 1] = (Math.random() - 0.5) * 10
        positions[i * 3 + 2] = (Math.random() - 0.5) * 10

        colors[i * 3] = Math.random()
        colors[i * 3 + 1] = Math.random()
        colors[i * 3 + 2] = 1

    }

    geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
    )

    geometry.setAttribute(
        "color",
        new THREE.BufferAttribute(colors, 3)
    )

    const textureLoader = new THREE.TextureLoader()

    const texture = textureLoader.load(
        "https://threejs.org/examples/textures/sprites/disc.png"
    )

    const material = new THREE.PointsMaterial({

        size: 0.05,

        map: texture,

        vertexColors: true,

        transparent: true,

        depthWrite: false,

        blending: THREE.AdditiveBlending

    })

    particleSystem = new THREE.Points(geometry, material)

    scene.add(particleSystem)

    setShape("sphere")

    return particleSystem

}

export function animateParticles() {

    const pos = geometry.attributes.position.array
    const time = Date.now() * 0.001

    for (let i = 0; i < PARTICLE_COUNT * 3; i++) {

        pos[i] += (targetPositions[i] * handInfluence - pos[i]) * 0.04

        pos[i] += Math.sin(time + i) * 0.0008

    }

    geometry.attributes.position.needsUpdate = true

    particleSystem.rotation.y += 0.001
    particleSystem.rotation.x += 0.0005

}