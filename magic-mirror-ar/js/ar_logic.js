/**
 * AR Logic Engine: Synchronizes Mind-AR Face Tracking and MediaPipe Pose Detection.
 */

// 1. System Initialization (On Page Load)
/**
 * AR Logic: High-Speed Initialization with Parallel Loading
 */

// 1. System Initialization (On Page Load)
/**
 * AR Logic: Auto-Start Measurement System
 */

// 1. System Initialization (On Page Load)
/**
 * AR Logic: Instant Camera Access & Measurement Start
 */

async function autoInitSystem() {
    const statusEl = document.getElementById('status');
    const sizeTag = document.getElementById('size-tag');
    
    console.log("AR Logic: Initializing...");
    statusEl.innerText = '🤖 STARTING CAMERA...';
    if(sizeTag) sizeTag.innerText = 'SCANNING...';

    try {
        // 1. Check if Pose Engine is loaded
        if (typeof pose === 'undefined') {
            statusEl.innerText = 'ERROR: POSE ENGINE NOT FOUND';
            return;
        }

        // 2. Warm up AI
        await pose.initialize();
        console.log("AI: Pose Engine Ready.");

        // 3. FORCE START CAMERA IMMEDIATELY
        // Hum Mind-AR ka wait nahi karenge, direct camera on karenge measurement ke liye
        const sceneEl = document.querySelector('a-scene');
        if (sceneEl && sceneEl.systems['mindar-face-system']) {
            
            // Mind-AR ko background mein start karna (Camera on karne ke liye)
            await sceneEl.systems['mindar-face-system'].start();
            
            statusEl.innerText = 'AI ACTIVE (BODY TRACKING ON)';
            statusEl.style.color = "#00f2ff";

            // 4. Start Pose Estimation Loop
            if (typeof startPoseEstimation === 'function') {
                console.log("AR Logic: Firing Measurement Engine...");
                startPoseEstimation(); 
            }
        }
    } catch (error) {
        console.error("Initialization Failed:", error);
        statusEl.innerText = 'CAMERA/AI LOAD ERROR';
    }
}

/**
 * Ye button ab sirf 3D model aur size indicators ko stable karne ke liye hai
 */
function startAR() {
    const statusEl = document.getElementById('status');
    statusEl.innerText = 'VIRTUAL MIRROR LIVE';
    console.log("AR Logic: Mirror is now fully synced.");
}

// UI Events for 3D Shirt Fitting
window.addEventListener('mindar-face-targetfound', () => {
    document.getElementById('status').innerText = 'FITTING ACTIVE';
});

window.addEventListener('mindar-face-targetlost', () => {
    document.getElementById('status').innerText = 'ALIGN YOUR FACE';
});