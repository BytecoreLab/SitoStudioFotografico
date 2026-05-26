const fs = require('fs');
const path = require('path');

const srcPath = path.join(__dirname, 'src/assets/wetransfer_main-logo-6-copia-png_2026-05-08_1049/Trailer/v&a trailer.mp4');
const destPath = path.join(__dirname, 'public/trailer.mp4');

try {
    fs.copyFileSync(srcPath, destPath);
    console.log('Video copiato in public con successo!');
} catch (err) {
    console.error('Errore durante la copia:', err);
}
