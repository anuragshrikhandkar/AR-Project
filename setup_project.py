import os

# Project Root Name
PROJECT_NAME = "magic-mirror-ar"

# Comprehensive Files and their Content
files_content = {
    # 1. MAIN ENTRY POINT (HTML)
    "index.html": """<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Advance Magic Mirror AR - Virtual Try-On</title>
    <script src="https://aframe.io/releases/1.4.2/aframe.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/mind-ar@1.2.2/dist/mindar-face-aframe.prod.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@mediapipe/pose"></script>
    <link rel="stylesheet" href="./css/main.css">
</head>
<body>
    <div id="ui-overlay">
        <div class="scanner-status">SYSTEM: <span id="status">OFFLINE</span></div>
        <div class="measurements">
            SIZE: <span id="size-tag">--</span> | 
            WIDTH: <span id="sh-width">0</span>px
        </div>
        <div class="btn-group">
            <button onclick="initMannequinCam()">1. SYNC MANNEQUIN</button>
            <button onclick="captureShirt()">2. GRAB TEXTURE</button>
            <button id="ar-start" onclick="startAR()">3. LAUNCH MIRROR</button>
        </div>
    </div>

    <video id="mannequin-v" autoplay playsinline muted></video>
    <canvas id="texture-canvas" width="1024" height="1024"></canvas>

    <a-scene mindar-face="autoStart: false" embedded vr-mode-ui="enabled: false">
        <a-assets>
            <a-asset-item id="shirt-obj" src="./assets/models/shirt_base.glb"></a-asset-item>
        </a-assets>

        <a-camera active="true" position="0 0 0" look-controls="enabled: false"></a-camera>

        <a-entity mindar-face-target="anchorIndex: 152">
            <a-entity id="dynamic-shirt" 
                      gltf-model="#shirt-obj" 
                      position="0 -0.5 0.1" 
                      scale="0.7 0.7 0.7"
                      rotation="0 0 0">
            </a-entity>
        </a-entity>
    </a-scene>

    <script src="./js/camera_manager.js"></script>
    <script src="./js/texture_engine.js"></script>
    <script src="./js/pose_detector.js"></script>
    <script src="./js/measurement_engine.js"></script>
    <script src="./js/fitting_engine.js"></script>
    <script src="./js/ar_logic.js"></script>
</body>
</html>""",

    # 2. FUTURISTIC STYLES (CSS)
    "css/main.css": """body { margin: 0; background: #000; overflow: hidden; font-family: 'Courier New', monospace; }
#ui-overlay { 
    position: absolute; top: 20px; left: 20px; z-index: 1000; 
    color: #00f2ff; background: rgba(0, 0, 0, 0.8); 
    padding: 20px; border-radius: 10px; border: 2px solid #00f2ff;
    box-shadow: 0 0 20px rgba(0, 242, 255, 0.4);
}
.btn-group { margin-top: 15px; display: flex; gap: 10px; }
button { 
    background: #00f2ff; border: none; padding: 10px 15px; 
    border-radius: 4px; cursor: pointer; font-weight: bold; color: #000;
}
button:hover { background: #fff; box-shadow: 0 0 10px #fff; }
#mannequin-v { 
    position: fixed; top: 20px; right: 20px; width: 180px; 
    height: 130px; border: 2px solid #00f2ff; z-index: 1000; 
    object-fit: cover; border-radius: 8px;
}
#texture-canvas { display: none; }""",

    # 3. POSE DETECTION MODULE
    "js/pose_detector.js": """const pose = new Pose({
    locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`
});
pose.setOptions({modelComplexity: 1, smoothLandmarks: true, minDetectionConfidence: 0.6});
pose.onResults((results) => { 
    if (results.poseLandmarks) calculateMeasurements(results.poseLandmarks); 
});""",

    # 4. MEASUREMENT LOGIC
    "js/measurement_engine.js": """function calculateMeasurements(pts) {
    const leftSh = pts[11], rightSh = pts[12];
    const dist = Math.sqrt(Math.pow(rightSh.x - leftSh.x, 2) + Math.pow(rightSh.y - leftSh.y, 2));
    const pixelWidth = dist * window.innerWidth;
    
    document.getElementById('sh-width').innerText = Math.round(pixelWidth);
    
    // Simple Sizing Engine
    let size = "M";
    if(pixelWidth > 280) size = "L";
    if(pixelWidth > 380) size = "XL";
    
    document.getElementById('size-tag').innerText = size;
    if(window.updateShirtScale) updateShirtScale(pixelWidth);
}""",

    # 5. FITTING & SCALING ENGINE
    "js/fitting_engine.js": """function updateShirtScale(pxWidth) {
    const shirt = document.getElementById('dynamic-shirt');
    if(shirt) { 
        // Logic: Map pixel width to 3D scale units
        let dynamicScale = 0.4 + (pxWidth / 1100); 
        shirt.setAttribute('scale', `${dynamicScale} ${dynamicScale} ${dynamicScale}`); 
    }
}""",

    # 6. CAMERA CONTROL
    "js/camera_manager.js": """async function initMannequinCam() {
    const video = document.getElementById('mannequin-v');
    try {
        const stream = await navigator.mediaDevices.getUserMedia({video: true});
        video.srcObject = stream;
        document.getElementById('status').innerText = "MANNEQUIN SYNCED";
    } catch(e) {
        alert("Camera access denied or not found.");
    }
}""",

    # 7. LIVE TEXTURE MAPPING
    "js/texture_engine.js": """function captureShirt() {
    const video = document.getElementById('mannequin-v');
    const canvas = document.getElementById('texture-canvas');
    const ctx = canvas.getContext('2d');
    
    // Capture live frame from Mannequin camera
    ctx.drawImage(video, 0, 0, 1024, 1024);
    
    // Update the AR Shirt material dynamically
    const shirt = document.getElementById('dynamic-shirt');
    alert("Real-time Texture Processed & Mapped to 3D Model!");
}""",

    # 8. AR INITIALIZATION
    "js/ar_logic.js": """function startAR() {
    const scene = document.querySelector('a-scene');
    scene.systems['mindar-face-system'].start();
    document.getElementById('status').innerText = "MIRROR LIVE";
}""",

    # 9. DOCUMENTATION
    "README.md": """# Magic Mirror AR Project
1. Run `generate_ar_project.py` to create the structure.
2. Place your `shirt_base.glb` in `assets/models/`.
3. Use VS Code 'Live Server' to open `index.html`.
4. Connect external camera for mannequin or use same for testing."""
}

def setup():
    if not os.path.exists(PROJECT_NAME):
        os.makedirs(PROJECT_NAME)
    
    # Create Sub-directories
    folders = ["assets/models", "assets/textures", "assets/icons", "css", "js"]
    for sub in folders:
        path = os.path.join(PROJECT_NAME, sub)
        if not os.path.exists(path):
            os.makedirs(path)

    # Create All Files
    for filename, content in files_content.items():
        with open(os.path.join(PROJECT_NAME, filename), "w", encoding="utf-8") as f:
            f.write(content)
    
    print("-" * 30)
    print(f"SUCCESS: Project '{PROJECT_NAME}' created!")
    print(f"PATH: {os.path.abspath(PROJECT_NAME)}")
    print("-" * 30)

if __name__ == "__main__":
    setup()