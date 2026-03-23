/**
 * Texture Engine: Captures mannequin feed and maps it to 3D AR Shirt.
 */

window.captureShirt = function() {
    const video = document.getElementById('mannequin-v');
    const canvas = document.getElementById('texture-canvas');
    const shirt = document.getElementById('dynamic-shirt');
    const statusEl = document.getElementById('status');

    // 1. Validation: Check if camera is actually streaming
    if (!video || video.srcObject === null || video.readyState < 2) {
        alert("🚨 ERROR: Mannequin Camera is NOT Synced! Click 'SYNC' first.");
        return;
    }

    // UI Feedback
    statusEl.innerText = "CAPTURING TEXTURE...";
    statusEl.style.color = "#ffff00"; // Processing Yellow

    const ctx = canvas.getContext('2d');

    // 2. Texture Optimization (Auto-Crop & Brighten)
    // Hum sirf center portion capture karenge taaki background na aaye
    const size = 1024; // High-res texture
    canvas.width = size;
    canvas.height = size;

    // Image ko brighten karne ke liye filters (Hackathon Hack!)
    ctx.filter = "brightness(1.2) contrast(1.1) saturate(1.2)";

    // Drawing the center of video feed onto the square canvas
    const sourceWidth = video.videoWidth;
    const sourceHeight = video.videoHeight;
    const minDim = Math.min(sourceWidth, sourceHeight);
    const startX = (sourceWidth - minDim) / 2;
    const startY = (sourceHeight - minDim) / 2;

    ctx.drawImage(video, startX, startY, minDim, minDim, 0, 0, size, size);

    // 3. Converting to Data URL
    const textureData = canvas.toDataURL('image/jpeg', 0.9);

    // 4. Applying to A-Frame 3D Model
    if (shirt) {
        // Mapping texture to the standard material
        shirt.setAttribute('material', {
            src: textureData,
            shader: 'standard',
            roughness: 0.6,
            metalness: 0.1,
            repeat: '1 1'
        });

        // Final UI Status
        statusEl.innerText = "MIRROR LIVE (TEXTURE APPLIED)";
        statusEl.style.color = "#00f2ff"; // Active Cyan
        
        console.log("Texture Engine: Design successfully mapped to 3D model.");
        alert("✅ Success: Design Captured from Mannequin!");
    } else {
        alert("🚨 Error: 3D Shirt Model not found in Scene!");
    }
};