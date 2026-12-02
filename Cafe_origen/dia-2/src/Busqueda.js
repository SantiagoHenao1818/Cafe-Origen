function normalizarTexto(texto) {
  if (typeof texto !== "string") {
    return "";
  }
  return texto.trim().toLowerCase();
}

function buscarPorTitulo(libros, titulo) {
  let comparaciones = 0;

  if (!Array.isArray(libros) || libros.length === 0) {
    return { libro: null, comparaciones };
  }

  const objetivo = normalizarTexto(titulo);

  for (let i = 0; i < libros.length; i++) {
    comparaciones += 1;
    const tituloActual = normalizarTexto(libros[i]?.titulo);

    if (tituloActual === objetivo) {
      return { libro: libros[i], comparaciones };
    }
  }

  return { libro: null, comparaciones };
}

function buscarPorAutor(libros, autor) {
  const encontrados = [];
  let comparaciones = 0;

  if (!Array.isArray(libros) || libros.length === 0) {
    return { libros: encontrados, comparaciones };
  }

  const objetivo = normalizarTexto(autor);

  for (let i = 0; i < libros.length; i++) {
    comparaciones += 1;
    const autorActual = normalizarTexto(libros[i]?.autor);

    if (autorActual === objetivo) {
      encontrados[encontrados.length] = libros[i];
    }
  }

  return { libros: encontrados, comparaciones };
}

function buscarPorPalabra(libros, palabra) {
  const encontrados = [];
  let comparaciones = 0;

  if (!Array.isArray(libros) || libros.length === 0) {
    return { libros: encontrados, comparaciones };
  }

  const termino = normalizarTexto(palabra);

  for (let i = 0; i < libros.length; i++) {
    comparaciones += 1;
    const tituloActual = normalizarTexto(libros[i]?.titulo);

    if (tituloActual.includes(termino)) {
      encontrados[encontrados.length] = libros[i];
    }
  }

  return { libros: encontrados, comparaciones };
}

module.exports = {
  buscarPorTitulo,
  buscarPorAutor,
  buscarPorPalabra,
};