// La API guarda las imágenes como texto y rechaza peticiones de más de 100 KB,
// así que cada imagen debe quedar bastante por debajo.
const MAXIMO = 75_000;

const INTENTOS = [
  { escala: 1, calidad: 0.85 },
  { escala: 1, calidad: 0.6 },
  { escala: 0.75, calidad: 0.5 },
  { escala: 0.5, calidad: 0.5 },
];

// Recorta la imagen al centro con la proporción pedida y la reduce.
export async function prepararImagen(
  archivo: File,
  ancho: number,
  alto: number,
): Promise<string> {
  let imagen: ImageBitmap;

  try {
    imagen = await createImageBitmap(archivo);
  } catch {
    throw new Error('No se pudo leer la imagen. Prueba con una JPG o PNG.');
  }

  try {
    const recorte = Math.min(imagen.width / ancho, imagen.height / alto);
    const anchoRecorte = ancho * recorte;
    const altoRecorte = alto * recorte;

    for (const { escala, calidad } of INTENTOS) {
      const lienzo = document.createElement('canvas');
      lienzo.width = Math.round(ancho * escala);
      lienzo.height = Math.round(alto * escala);

      const contexto = lienzo.getContext('2d');
      if (!contexto) {
        throw new Error('Tu navegador no pudo preparar la imagen.');
      }

      // JPEG no admite transparencia: sin fondo, un PNG transparente queda negro.
      contexto.fillStyle = 'white';
      contexto.fillRect(0, 0, lienzo.width, lienzo.height);
      contexto.drawImage(
        imagen,
        (imagen.width - anchoRecorte) / 2,
        (imagen.height - altoRecorte) / 2,
        anchoRecorte,
        altoRecorte,
        0,
        0,
        lienzo.width,
        lienzo.height,
      );

      const resultado = lienzo.toDataURL('image/jpeg', calidad);
      if (resultado.length <= MAXIMO) {
        return resultado;
      }
    }
  } finally {
    imagen.close();
  }

  throw new Error('La imagen es demasiado grande. Prueba con otra.');
}
