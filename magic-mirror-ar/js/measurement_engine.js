/**
 * Advanced Measurement Engine: Tuned for S, M, L, XL with Distance Calibration.
 * Calculates real-time body dimensions from MediaPipe Landmarks.
 */
/**
 * Measurement Engine: Calibrated for S, M, L, XL
 * Uses Resolution Independent Normalized Coordinates.
 */

// Smoothing ke liye variables
/**
 * Measurement Engine: Body-Pose Shoulder Analysis
 * Optimized for S, M, L, XL with High Stability.
 */

let smoothWidth = 0;
const SMOOTHING_FACTOR = 0.15; // Jitter control (0.1 to 0.3 is best)

window.calculateMeasurements = function(pts) {
    // 1. Landmark Selection (11: Left Shoulder, 12: Right Shoulder)
    const left = pts[11];
    const right = pts[12];

    // Visibility Guard: Check if shoulders are clear
    if (!left || !right || left.visibility < 0.75 || right.visibility < 0.75) {
        document.getElementById('status').innerText = "CALIBRATING... (STAND STRAIGHT)";
        return;
    }

    // 2. Normalized Pixel Distance
    // window.innerWidth use karne se resolution independent result milta hai
    const dx = (right.x - left.x) * window.innerWidth;
    const dy = (right.y - left.y) * window.innerHeight;
    const rawPxWidth = Math.sqrt(Math.pow(dx, 2) + Math.pow(dy, 2));

    // 3. Exponential Moving Average (Smoothing)
    // Isse numbers "vibrate" nahi karenge, smooth transition hoga
    if (smoothWidth === 0) smoothWidth = rawPxWidth;
    smoothWidth = (rawPxWidth * SMOOTHING_FACTOR) + (smoothWidth * (1 - SMOOTHING_FACTOR));

    // 4. Update UI Width
    const displayWidth = Math.round(smoothWidth);
    document.getElementById('sh-width').innerText = displayWidth;
    
    // 5. REFINED SIZE LOGIC (Calibrated for 720p/1080p Webcams)
    let size = "SCANNING...";
    let sizeColor = "#00f2ff";

    // Standard Range (At 5-7 feet distance)
    if (displayWidth > 50) {
        if (displayWidth < 320) {
            size = "SMALL (S)";
        } else if (displayWidth >= 320 && displayWidth < 450) {
            size = "MEDIUM (M)";
        } else if (displayWidth >= 450 && displayWidth < 580) {
            size = "LARGE (L)";
        } else if (displayWidth >= 580 && displayWidth < 750) {
            size = "EXTRA LARGE (XL)";
            sizeColor = "#ff00ea";
        } else {
            // Ab 750px ke upar hi TOO CLOSE dikhayega
            size = "TOO CLOSE / XXL";
            sizeColor = "#ffea00";
        }
    }

    // Apply to UI
    const sizeTag = document.getElementById('size-tag');
    if (sizeTag) {
        sizeTag.innerText = size;
        sizeTag.style.color = sizeColor;
        sizeTag.style.textShadow = `0 0 10px ${sizeColor}`;
    }

    // 6. Sync with Fitting Engine
    if (typeof window.updateShirtScale === "function") {
        window.updateShirtScale(displayWidth);
    }
};