const { buscarPorTitulo, buscarPorAutor, buscarPorPalabra } = require("./Busqueda");

const muestra8Libros = [
  { id: 1, titulo: "Cien años de soledad", autor: "Gabriel García Márquez" },
  { id: 2, titulo: "El amor en los tiempos del cólera", autor: "Gabriel García Márquez" },
  { id: 3, titulo: "La hojarasca", autor: "Gabriel García Márquez" },
  { id: 4, titulo: "Delirio", autor: "Laura Restrepo" },
  { id: 5, titulo: "Rayuela", autor: "Julio Cortázar" },
  { id: 6, titulo: "Ficciones", autor: "Jorge Luis Borges" },
  { id: 7, titulo: "Pedro Páramo", autor: "Juan Rulfo" },
  { id: 8, titulo: "La ciudad y los perros", autor: "Mario Vargas Llosa" },
];

console.log("Buscar '  delirio  ' en 8 libros:", buscarPorTitulo(muestra8Libros, "  delirio  "));
console.log("Buscar autor García Márquez:", buscarPorAutor(muestra8Libros, "gabriel garcía márquez"));
console.log("Buscar palabra 'amor':", buscarPorPalabra(muestra8Libros, "amor"));

function generarCatalogo(n) {
  const catalogo = [];
  for (let i = 0; i < n; i++) {
    catalogo[catalogo.length] = {
      id: i + 1,
      titulo: `Libro ${i + 1}`,
      autor: `Autor ${(i % 5) + 1}`,
    };
  }
  return catalogo;
}

const tamanos = [100, 1000, 10000];
const tabla = [];

for (const n of tamanos) {
  const libros = generarCatalogo(n);
  const primero = libros[0].titulo;
  const medio = libros[Math.floor(n / 2)].titulo;
  const ultimo = libros[n - 1].titulo;
  const noExiste = "Libro Inexistente";

  tabla[tabla.length] = {
    n,
    primero: buscarPorTitulo(libros, primero).comparaciones,
    medio: buscarPorTitulo(libros, medio).comparaciones,
    ultimo: buscarPorTitulo(libros, ultimo).comparaciones,
    noExiste: buscarPorTitulo(libros, noExiste).comparaciones,
  };
}

console.table(tabla);