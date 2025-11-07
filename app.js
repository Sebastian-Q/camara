// Referencias al DOM
const openCameraBtn = document.getElementById('openCamera');
const cameraContainer = document.getElementById('cameraContainer');
const video = document.getElementById('video');
const takePhotoBtn = document.getElementById('takePhoto');
const retakePhotoBtn = document.getElementById('retakePhoto');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

let stream = null;
let deferredPrompt;

// --- Instalación PWA ---
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
});

// --- Abrir cámara (FRONTAL) ---
async function openCamera() {
  try {
    const constraints = {
      video: { facingMode: { ideal: 'user' }, width: { ideal: 320 }, height: { ideal: 240 } },
      audio: false
    };

    stream = await navigator.mediaDevices.getUserMedia(constraints);
    video.srcObject = stream;

    cameraContainer.style.display = 'block';
    openCameraBtn.textContent = 'Cámara Abierta';
    openCameraBtn.disabled = true;

    video.style.display = 'block';
    canvas.style.display = 'none';
    takePhotoBtn.style.display = 'inline-block';
    retakePhotoBtn.style.display = 'none';

    console.log('✅ Cámara abierta');
  } catch (error) {
    console.error('❌ Error al acceder a la cámara:', error);
    alert('No se pudo acceder a la cámara. Asegúrate de dar permisos.');
  }
}

// --- Tomar foto ---
function takePhoto() {
  if (!stream) {
    alert('Primero debes abrir la cámara');
    return;
  }

  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  // Mostrar canvas y ocultar video
  video.style.display = 'none';
  canvas.style.display = 'block';

  // Detener la cámara y ocultar el botón de foto
  closeCamera();
  takePhotoBtn.style.display = 'none';
  retakePhotoBtn.style.display = 'inline-block';

  console.log('📸 Foto capturada y mostrada en el mismo recuadro');
}

// --- Volver a tomar foto ---
function retakePhoto() {
  canvas.style.display = 'none';
  openCamera();
}

// --- Cerrar cámara ---
function closeCamera() {
  if (stream) {
    stream.getTracks().forEach(track => track.stop());
    stream = null;
    video.srcObject = null;
    openCameraBtn.textContent = 'Abrir Cámara';
    openCameraBtn.disabled = false;
    console.log('🔒 Cámara cerrada');
  }
}

// Eventos
openCameraBtn.addEventListener('click', openCamera);
takePhotoBtn.addEventListener('click', takePhoto);
retakePhotoBtn.addEventListener('click', retakePhoto);
window.addEventListener('beforeunload', closeCamera);
