const Busqueda = require("./Busqueda");

const titulos = [
  "Cien años de soledad",
  "El amor en los tiempos del cólera",
  "La ciudad y los perros",
  "El principito",
  "Rayuela",
  "Café de Colombia",
  "La casa de los espíritus",
  "Crónica de una muerte anunciada",
];

const autores = [
  "Gabriel García Márquez",
  "Mario Vargas Llosa",
  "Antoine de Saint-Exupéry",
  "Julio Cortázar",
  "Isabel Allende",
  "Laura Restrepo",
];

const sedes = ["Medellín", "Bogotá", "Cali", "Pereira"];

function generarLibros(cantidad, copiasRepetidas) {
  if (cantidad === undefined) {
    cantidad = 10000;
  }
  if (copiasRepetidas === undefined) {
    copiasRepetidas = 0;
  }
  if (!Number.isInteger(cantidad) || cantidad < 1) {
    throw new Error("La cantidad debe ser un entero positivo.");
  }
  if (!Number.isInteger(copiasRepetidas) || copiasRepetidas < 0) {
    throw new Error("Las copias repetidas deben ser un entero igual o mayor a cero.");
  }

  const libros = [];
  for (let i = 0; i < cantidad; i++) {
    libros.push({
      id: i + 1,
      titulo: titulos[i % titulos.length],
      autor: autores[i % autores.length],
      isbn: "978" + String(1000000000 + i),
      sede: sedes[i % sedes.length],
    });
  }

  const libroRepetido = libros[Math.floor(cantidad / 2)];
  for (let i = 0; i < copiasRepetidas; i++) {
    libros.push({
      id: cantidad + i + 1,
      titulo: libroRepetido.titulo,
      autor: libroRepetido.autor,
      isbn: libroRepetido.isbn,
      sede: sedes[(i + 1) % sedes.length],
    });
  }

  return libros;
}

function copiarYOrdenarPorIsbn(libros) {
  const ordenados = [];
  for (let i = 0; i < libros.length; i++) {
    ordenados.push(libros[i]);
  }

  ordenados.sort(function (a, b) {
    if (a.isbn < b.isbn) {
      return -1;
    }
    if (a.isbn > b.isbn) {
      return 1;
    }
    return 0;
  });

  return ordenados;
}

function listaDeUnLibro(libro) {
  const libros = [];
  if (libro !== null) {
    libros.push(libro);
  }
  return libros;
}

function mostrarConsulta(nombre, algoritmo, libros, comparaciones) {
  console.log("\nConsulta: " + nombre);
  console.log("Algoritmo: " + algoritmo);

  if (libros.length === 0) {
    console.log("Resultado: sin resultados");
  } else {
    let resultado = "";
    let limite = libros.length;
    if (limite > 3) {
      limite = 3;
    }

    for (let i = 0; i < limite; i++) {
      if (i > 0) {
        resultado += "; ";
      }
      resultado += libros[i].titulo + " - " + libros[i].sede;
      resultado += " (ISBN " + libros[i].isbn + ")";
    }
    if (libros.length > limite) {
      resultado += "; ... y " + (libros.length - limite) + " más";
    }
    resultado += " (" + libros.length + " coincidencia(s))";
    console.log("Resultado: " + resultado);
  }

  console.log("Comparaciones: " + comparaciones);
}

function ejecutarReporte() {
  const libros = generarLibros(10000, 3);
  const librosOrdenados = copiarYOrdenarPorIsbn(libros);
  const isbnRepetido = libros[5000].isbn;
  const isbnAusente = "9799999999999";

  console.log("Catálogo: " + libros.length + " registros.");
  console.log("ISBN repetido de prueba: " + isbnRepetido);
  console.log(
    "Primera posición encontrada: " +
      Busqueda.primeraPosicionIsbn(librosOrdenados, isbnRepetido)
  );
  console.log("\nReporte de consultas:");

  const porTitulo = Busqueda.buscarPorTitulo(libros, "El principito");
  mostrarConsulta(
    "Título: El principito",
    "Búsqueda lineal por título",
    listaDeUnLibro(porTitulo.libro),
    porTitulo.comparaciones
  );

  const porAutor = Busqueda.buscarPorAutor(libros, "Gabriel García Márquez");
  mostrarConsulta(
    "Autor: Gabriel García Márquez",
    "Búsqueda lineal por autor",
    porAutor.libros,
    porAutor.comparaciones
  );

  const porPalabra = Busqueda.buscarPorPalabra(libros, "café");
  mostrarConsulta(
    "Palabra: café",
    "Búsqueda lineal por palabra",
    porPalabra.libros,
    porPalabra.comparaciones
  );

  const isbnIterativo = Busqueda.buscarPorIsbnIterativo(
    librosOrdenados,
    isbnRepetido
  );
  mostrarConsulta(
    "ISBN: " + isbnRepetido,
    "Búsqueda binaria iterativa",
    listaDeUnLibro(isbnIterativo.libro),
    isbnIterativo.comparaciones
  );

  const isbnRecursivo = Busqueda.buscarPorIsbnRecursivo(
    librosOrdenados,
    isbnRepetido
  );
  mostrarConsulta(
    "ISBN: " + isbnRepetido,
    "Búsqueda binaria recursiva",
    listaDeUnLibro(isbnRecursivo.libro),
    isbnRecursivo.comparaciones
  );

  const todasLasCopias = Busqueda.buscarCopiasPorIsbn(
    librosOrdenados,
    isbnRepetido
  );
  mostrarConsulta(
    "Todas las copias del ISBN: " + isbnRepetido,
    "Primera posición binaria y recorrido hacia la derecha",
    todasLasCopias.libros,
    todasLasCopias.comparaciones
  );

  const noEncontrado = Busqueda.buscarPorIsbnIterativo(
    librosOrdenados,
    isbnAusente
  );
  mostrarConsulta(
    "ISBN inexistente: " + isbnAusente,
    "Búsqueda binaria iterativa",
    listaDeUnLibro(noEncontrado.libro),
    noEncontrado.comparaciones
  );
}

if (require.main === module) {
  ejecutarReporte();
}

module.exports = {
  generarLibros: generarLibros,
  ejecutarReporte: ejecutarReporte,
};
