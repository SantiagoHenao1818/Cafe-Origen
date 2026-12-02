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
    const tituloActual = normalizarTexto(libros[i] && libros[i].titulo);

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
    const autorActual = normalizarTexto(libros[i] && libros[i].autor);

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
    const tituloActual = normalizarTexto(libros[i] && libros[i].titulo);

    if (tituloActual.includes(termino)) {
      encontrados[encontrados.length] = libros[i];
    }
  }

  return { libros: encontrados, comparaciones };
}

function buscarPorIsbnIterativo(librosOrdenados, isbn) {
  if (!Array.isArray(librosOrdenados)) {
    return { libro: null, comparaciones: 0 };
  }

  let izquierda = 0;
  let derecha = librosOrdenados.length - 1;
  let comparaciones = 0;

  while (izquierda <= derecha) {
    const medio = Math.floor((izquierda + derecha) / 2);
    comparaciones += 1;
    const libroActual = librosOrdenados[medio];
    const isbnActual = libroActual && libroActual.isbn;

    if (isbnActual === isbn) {
      return { libro: libroActual, comparaciones: comparaciones };
    }

    if (isbnActual < isbn) {
      izquierda = medio + 1;
    } else {
      derecha = medio - 1;
    }
  }

  return { libro: null, comparaciones: comparaciones };
}

function buscarIsbnRecursivo(libros, isbn, izquierda, derecha, contador) {
  if (izquierda > derecha) {
    return null;
  }

  const medio = Math.floor((izquierda + derecha) / 2);
  const libroActual = libros[medio];
  const isbnActual = libroActual && libroActual.isbn;
  contador.comparaciones += 1;

  if (isbnActual === isbn) {
    return libroActual;
  }
  if (isbnActual < isbn) {
    return buscarIsbnRecursivo(libros, isbn, medio + 1, derecha, contador);
  }
  return buscarIsbnRecursivo(libros, isbn, izquierda, medio - 1, contador);
}

function buscarPorIsbnRecursivo(librosOrdenados, isbn) {
  const contador = { comparaciones: 0 };
  if (!Array.isArray(librosOrdenados)) {
    return { libro: null, comparaciones: 0 };
  }

  const libro = buscarIsbnRecursivo(
    librosOrdenados,
    isbn,
    0,
    librosOrdenados.length - 1,
    contador
  );
  return { libro: libro, comparaciones: contador.comparaciones };
}

function encontrarPrimeraPosicionIsbn(librosOrdenados, isbn, contador) {
  if (!Array.isArray(librosOrdenados)) {
    return -1;
  }

  let izquierda = 0;
  let derecha = librosOrdenados.length - 1;
  let primeraPosicion = -1;

  while (izquierda <= derecha) {
    const medio = Math.floor((izquierda + derecha) / 2);
    contador.comparaciones += 1;
    const libroActual = librosOrdenados[medio];
    const isbnActual = libroActual && libroActual.isbn;

    if (isbnActual === isbn) {
      primeraPosicion = medio;
      derecha = medio - 1;
    } else if (isbnActual < isbn) {
      izquierda = medio + 1;
    } else {
      derecha = medio - 1;
    }
  }

  return primeraPosicion;
}

function primeraPosicionIsbn(librosOrdenados, isbn) {
  const contador = { comparaciones: 0 };
  return encontrarPrimeraPosicionIsbn(librosOrdenados, isbn, contador);
}

function buscarCopiasPorIsbn(librosOrdenados, isbn) {
  const encontrados = [];
  const contador = { comparaciones: 0 };
  const primeraPosicion = encontrarPrimeraPosicionIsbn(
    librosOrdenados,
    isbn,
    contador
  );

  if (primeraPosicion === -1) {
    return {
      libros: encontrados,
      primeraPosicion: primeraPosicion,
      comparaciones: contador.comparaciones,
    };
  }

  for (let i = primeraPosicion; i < librosOrdenados.length; i++) {
    contador.comparaciones += 1;
    const libroActual = librosOrdenados[i];
    if (!libroActual || libroActual.isbn !== isbn) {
      break;
    }
    encontrados.push(librosOrdenados[i]);
  }

  return {
    libros: encontrados,
    primeraPosicion: primeraPosicion,
    comparaciones: contador.comparaciones,
  };
}

module.exports = {
  buscarPorTitulo,
  buscarPorAutor,
  buscarPorPalabra,
  buscarPorIsbnIterativo,
  buscarPorIsbnRecursivo,
  primeraPosicionIsbn,
  buscarCopiasPorIsbn,
};