# Catálogo Libro Abierto v0.1

Proyecto de práctica de algoritmos de búsqueda. Genera un catálogo de 10.000 libros con título, autor, ISBN y sede, y muestra consultas lineales y binarias con el número de comparaciones.

## Requisitos y ejecución

Se necesita Node.js. Desde esta carpeta (`Cafe_origen/dia-2`), ejecuta:

```bash
node src/catalogo.js
```

El catálogo de demostración contiene 10.000 libros base y agrega tres copias con un ISBN compartido para probar la búsqueda de duplicados.

## Consultas soportadas

- **Título:** búsqueda lineal exacta; devuelve el primer libro coincidente.
- **Autor:** búsqueda lineal exacta; devuelve todos los libros coincidentes.
- **Palabra:** búsqueda lineal parcial en el título; devuelve todas las coincidencias.
- **ISBN:** búsqueda binaria iterativa y recursiva para encontrar una copia.
- **ISBN repetido:** búsqueda binaria de la primera posición y recorrido a la derecha para reunir las copias consecutivas.

La búsqueda binaria requiere que los registros estén ordenados por ISBN; las consultas textuales usan búsqueda lineal sobre el catálogo sin ordenar.
