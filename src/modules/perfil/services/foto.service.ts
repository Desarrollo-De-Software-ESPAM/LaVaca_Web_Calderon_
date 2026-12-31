const LADO = 256;

// La API guarda la foto como texto y solo acepta peticiones pequeñas, por eso
// se recorta en cuadrado y se reduce antes de convertirla.
export async function prepararFoto(archivo: File): Promise<string> {
  let imagen: ImageBitmap;

  try {
    imagen = await createImageBitmap(archivo);
  } catch {
    throw new Error('No se pudo leer la imagen. Prueba con una JPG o PNG.');
  }

  const lienzo = document.createElement('canvas');
  lienzo.width = LADO;
  lienzo.height = LADO;

  const contexto = lienzo.getContext('2d');
  if (!contexto) {
    imagen.close();
    throw new Error('Tu navegador no pudo preparar la imagen.');
  }

  const lado = Math.min(imagen.width, imagen.height);

  // JPEG no admite transparencia: sin fondo, un PNG transparente queda negro.
  contexto.fillStyle = 'white';
  contexto.fillRect(0, 0, LADO, LADO);
  contexto.drawImage(
    imagen,
    (imagen.width - lado) / 2,
    (imagen.height - lado) / 2,
    lado,
    lado,
    0,
    0,
    LADO,
    LADO,
  );
  imagen.close();

  return lienzo.toDataURL('image/jpeg', 0.85);
}
