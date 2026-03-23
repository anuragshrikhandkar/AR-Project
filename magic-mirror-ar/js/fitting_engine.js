/**
 * Fitting Engine: Maps pixel measurements to 3D Model transforms.
 * Handles scaling and vertical positioning for S, M, L, and XL sizes.
 */
/**
 * Fitting Engine: Professional 3D Shirt Alignment
 * Optimized for S, M, L, XL sizes with auto-stabilization.
 */
/**
 * Pro Fitting Engine: Stable 3D Overlay with Smoothing
 */

let currentScale = 0.5; // Initial scale for smoothing

window.updateShirtScale = function(pxWidth) {
    const shirt = document.getElementById('dynamic-shirt');
    if (!shirt) return;

    // 1. Target Scale Calculation (Calibrated Base)
    // 1300 factor is great for balanced sizing
    let targetScale = 0.32 + (pxWidth / 1300);

    // 2. Clamping Limits (S to XL)
    const MIN_S = 0.48;
    const MAX_S = 1.35;
    if (targetScale < MIN_S) targetScale = MIN_S;
    if (targetScale > MAX_S) targetScale = MAX_S;

    // 3. EXPONENTIAL SMOOTHING (Jitter Control)
    // 0.2 means the shirt follows you with 20% speed (Lag-free but stable)
    currentScale = (targetScale * 0.2) + (currentScale * 0.8);

    // 4. Apply Scaling
    shirt.setAttribute('scale', {
        x: currentScale,
        y: currentScale,
        z: currentScale
    });

    // 5. Intelligent Y-Axis (Vertical Position)
    // Shoulder Level Logic: Width badhne par shirt upar aani chahiye
    let posY = -0.52; // Default

    if (pxWidth > 580) {
        posY = -0.38; // XL: High Neck Alignment
    } else if (pxWidth >= 400 && pxWidth <= 580) {
        posY = -0.48; // L / M: Standard Chest Alignment
    } else {
        posY = -0.42; // Small: Upper Body Alignment
    }

    // 6. Final Transforms
    // Z: 0.32 ensures shirt is always in front of the body
    shirt.setAttribute('position', {
        x: 0,
        y: posY,
        z: 0.32
    });

    // Reset rotation to ensure front view
    shirt.setAttribute('rotation', {x: 0, y: 0, z: 0});
};