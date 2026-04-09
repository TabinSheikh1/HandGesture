import { setInfluence } from "./particles.js"
// js/handTracking.js
export function initHandTracking(particleSystem, setInfluence){

    const hands = new Hands({
        locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
    })

    hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5
    })

    hands.onResults((results) => {
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            const landmarks = results.multiHandLandmarks[0]

            // rotate particle system
            const palmX = (landmarks[9].x - 0.5) * 10
            const palmY = -(landmarks[9].y - 0.5) * 10
            particleSystem.rotation.y = palmX * 0.5
            particleSystem.rotation.x = palmY * 0.5

            // calculate distance between thumb tip (4) and pinky tip (20)
            const dist = Math.hypot(
                landmarks[4].x - landmarks[20].x,
                landmarks[4].y - landmarks[20].y
            )

            // expand or contract particles
            if (dist > 0.4) {
                setInfluence(1.6)
            } else {
                setInfluence(0.5)
            }
        }
    })

    // setup webcam
    const video = document.createElement("video")
    const cameraUtils = new Camera(video, {
        onFrame: async () => { await hands.send({ image: video }) },
        width: 640,
        height: 480
    })
    cameraUtils.start()
}