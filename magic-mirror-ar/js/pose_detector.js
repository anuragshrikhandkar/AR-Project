/**
 * Pose Detector Engine: MediaPipe Skeleton + Real-time Body Tracking
 */

// 1. MediaPipe Pose Initialize
const pose = new Pose({
    locateFile: (file) => {
        return `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`;
    }
});

// Configuration for Hackathon (Fast & Accurate)
pose.setOptions({
    modelComplexity: 1, // 1 for better accuracy in crowded hackathon halls
    smoothLandmarks: true,
    enableSegmentation: false,
    minDetectionConfidence: 0.6,
    minTrackingConfidence: 0.6
});

// 2. Results Handler (Jab AI body detect karega)
pose.onResults((results) => {
    if (!results.poseLandmarks) {
        return; 
    }

    // A. Visual Debugging: Skeleton Draw (Optional but recommended for Demo)
    // Agar aapne index.html mein canvas dala hai, toh ye wahan skeleton banayega
    drawSkeleton(results);

    // B. Logic Connection: Measurement Engine ko data bhejna
    if (typeof window.calculateMeasurements === "function") {
        window.calculateMeasurements(results.poseLandmarks);
    }
});

// 3. Main Camera Loop Function
async function startPoseEstimation() {
    const videoElement = document.querySelector('video'); // Mind-AR ya DroidCam ka video

    if (!videoElement) {
        console.warn("Pose Detector: Waiting for video stream...");
        setTimeout(startPoseEstimation, 1000);
        return;
    }

    console.log("Pose Detector: AI Engine Initializing...");
    
    // Warm up the AI
    await pose.initialize();
    
    // High-performance Frame Loop
    async function onFrame() {
        if (videoElement.readyState >= 2) {
            await pose.send({ image: videoElement });
        }
        requestAnimationFrame(onFrame);
    }

    onFrame();
    console.log("Pose Detector: LIVE - Body Tracking Active!");
}

/**
 * Helper: Draw Skeleton on Screen (For Judges to see AI in action)
 */
function drawSkeleton(results) {
    const canvas = document.getElementById('debug-canvas');
    if (!canvas) return; // Agar canvas nahi hai toh skip karega

    const canvasCtx = canvas.getContext('2d');
    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw landmarks (Points)
    for (const landmark of results.poseLandmarks) {
        canvasCtx.fillStyle = '#00f2ff'; // Cyan points
        canvasCtx.beginPath();
        canvasCtx.arc(landmark.x * canvas.width, landmark.y * canvas.height, 3, 0, 2 * Math.PI);
        canvasCtx.fill();
    }
    canvasCtx.restore();
}