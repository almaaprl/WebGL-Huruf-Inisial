var freeze = false;
var rotationAxis = [1.0, 0.0, 0.0]; // Default rotasi sumbu X
var manualRotation = { x: 0, y: 0, z: 0 };
var rotationSpeed = 0.05;

// Klik mouse untuk toggle pause
function onMouseClick(event){
    freeze = !freeze;
    console.log("Rotasi " + (freeze ? "di-pause" : "dilanjutkan"));
}
document.addEventListener('click', onMouseClick, false);

// SPACE untuk pause/resume
function onKeydown(event){
    // Space bar
    if(event.keyCode == 32){
        event.preventDefault();
        freeze = !freeze;
        console.log("Rotasi " + (freeze ? "di-pause" : "dilanjutkan"));
    }
    
    // Arrow keys untuk rotasi manual
    // Arrow Left (37) - Rotasi Y ke kiri
    if(event.keyCode == 37){
        event.preventDefault();
        manualRotation.y -= rotationSpeed;
    }
    // Arrow Right (39) - Rotasi Y ke kanan
    if(event.keyCode == 39){
        event.preventDefault();
        manualRotation.y += rotationSpeed;
    }
    // Arrow Up (38) - Rotasi X ke atas
    if(event.keyCode == 38){
        event.preventDefault();
        manualRotation.x += rotationSpeed;
    }
    // Arrow Down (40) - Rotasi X ke bawah
    if(event.keyCode == 40){
        event.preventDefault();
        manualRotation.x -= rotationSpeed;
    }
    
    // Q (81) - Rotasi Z counter-clockwise
    if(event.keyCode == 81){
        event.preventDefault();
        manualRotation.z += rotationSpeed;
    }
    // E (69) - Rotasi Z clockwise
    if(event.keyCode == 69){
        event.preventDefault();
        manualRotation.z -= rotationSpeed;
    }
    
    // R (82) - Reset rotasi
    if(event.keyCode == 82){
        event.preventDefault();
        manualRotation = { x: 0, y: 0, z: 0 };
        if(typeof resetModel === 'function') {
            resetModel();
        }
        console.log("Rotasi di-reset ke posisi awal");
    }
}

document.addEventListener('keydown', onKeydown, false);

// Mouse wheel untuk zoom (opsional, bisa diaktifkan nanti)
function onMouseWheel(event){
    event.preventDefault();
    // Bisa ditambahkan fungsi zoom di sini
}
document.addEventListener('wheel', onMouseWheel, false);