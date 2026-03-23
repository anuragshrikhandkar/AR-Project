
async function initMannequinCam() {
    const v = document.getElementById('mannequin-v');
    try {
        const s = await navigator.mediaDevices.getUserMedia({video: true});
        v.srcObject = s;
        v.style.display = 'block';
        document.getElementById('status').innerText = 'MANNEQUIN CONNECTED';
    } catch(e) { alert("Camera Error! Please check DroidCam connection."); }
}