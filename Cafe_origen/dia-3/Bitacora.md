# Bitácora de Ordenamiento — Libro Abierto (v0.2)

## Traza de las dos primeras pasadas de Bubble Sort (muestra de 8 años: 1924 a 2007)

Años iniciales (8 elementos): `[1985, 1924, 2007, 1950, 1999, 1940, 1972, 1961]`

### Pasada 1 (`i = 0`, revisa índices `j = 0` hasta `6`)
- Compara `1985` y `1924` → `1985 > 1924` → intercambia → `[1924, 1985, 2007, 1950, 1999, 1940, 1972, 1961]`
- Compara `1985` y `2007` → `1985 > 2007` es falso → no intercambia
- Compara `2007` y `1950` → `2007 > 1950` → intercambia → `[1924, 1985, 1950, 2007, 1999, 1940, 1972, 1961]`
- Compara `2007` y `1999` → `2007 > 1999` → intercambia → `[1924, 1985, 1950, 1999, 2007, 1940, 1972, 1961]`
- Compara `2007` y `1940` → `2007 > 1940` → intercambia → `[1924, 1985, 1950, 1999, 1940, 2007, 1972, 1961]`
- Compara `2007` y `1972` → `2007 > 1972` → intercambia → `[1924, 1985, 1950, 1999, 1940, 1972, 2007, 1961]`
- Compara `2007` y `1961` → `2007 > 1961` → intercambia → `[1924, 1985, 1950, 1999, 1940, 1972, 1961, 2007]`
- **Fin de Pasada 1:** el mayor (`2007`) ya quedó en su posición final al extremo derecho.

### Pasada 2 (`i = 1`, revisa índices `j = 0` hasta `5`)
- Compara `1924` y `1985` → no intercambia
- Compara `1985` y `1950` → `1985 > 1950` → intercambia → `[1924, 1950, 1985, 1999, 1940, 1972, 1961, 2007]`
- Compara `1985` y `1999` → no intercambia
- Compara `1999` y `1940` → `1999 > 1940` → intercambia → `[1924, 1950, 1985, 1940, 1999, 1972, 1961, 2007]`
- Compara `1999` y `1972` → `1999 > 1972` → intercambia → `[1924, 1950, 1985, 1940, 1972, 1999, 1961, 2007]`
- Compara `1999` y `1961` → `1999 > 1961` → intercambia → `[1924, 1950, 1985, 1940, 1972, 1961, 1999, 2007]`
- **Fin de Pasada 2:** `1999` queda colocado antes de `2007` (y al terminar todas las pasadas, la muestra queda ordenada de `1924` a `2007`).

## Medición con 1.000 libros: `bubbleSort` vs. `bubbleSortOptimizado`

Al probar con `1.000` libros en tres estados (aleatorio, ya ordenado e invertido):

- **Estado ya ordenado (Mejor caso de la optimizada — $O(n)$):** `bubbleSortOptimizado` realiza `n - 1` (`999`) comparaciones y `0` intercambios en la primera pasada, deteniéndose temprano. La versión sin optimizar hace todas las comparaciones (`499.500`) de todas formas.
- **Estado invertido (Peor caso — $O(n^2)$):** se necesitan intercambios en casi cada paso, alcanzando el máximo de pares (`499.500` comparaciones y `499.500` intercambios para `n = 1.000`).
- **Estado aleatorio ($O(n^2)$ en el peor/caso cuadrático):** hace las mismas `499.500` comparaciones y una cantidad intermedia de intercambios según qué tan desordenados vengan los años.

## Trazas sobre [2006, 1967, 2004, 1924, 1999]

### Selection Sort (busca el mínimo y lo lleva a su posición)
- Inicial: `[2006, 1967, 2004, 1924, 1999]`
- Después de pasada 1 (mínimo `1924` va al índice 0): `[1924, 1967, 2004, 2006, 1999]`
- Después de pasada 2 (mínimo `1967` ya está en índice 1): `[1924, 1967, 2004, 2006, 1999]`
- Después de pasada 3 (mínimo `1999` va al índice 2): `[1924, 1967, 1999, 2006, 2004]`
- Después de pasada 4 (mínimo `2004` va al índice 3): `[1924, 1967, 1999, 2004, 2006]`

### Insertion Sort (inserta cada elemento en su lugar en la parte ya ordenada)
- Inicial: `[2006, 1967, 2004, 1924, 1999]`
- Después de pasada 1 (`1967` antes de `2006`): `[1967, 2006, 2004, 1924, 1999]`
- Después de pasada 2 (`2004` entre `1967` y `2006`): `[1967, 2004, 2006, 1924, 1999]`
- Después de pasada 3 (`1924` hasta el inicio): `[1924, 1967, 2004, 2006, 1999]`
- Después de pasada 4 (`1999` antes de `2004`): `[1924, 1967, 1999, 2004, 2006]`

## Medición con 2.000 libros: `BubbleOpt`, `Selection` e `Insertion`

| Estado | Algoritmo | Comparaciones | Intercambios | TiempoMs |
| :--- | :--- | :---: | :---: | :---: |
| Aleatorio | BubbleOpt | 1998439 | 998872 | 11.016 |
| Aleatorio | Selection | 1999000 | 1977 | 5.023 |
| Aleatorio | Insertion | 1000863 | 998872 | 2.325 |
| Ordenado | BubbleOpt | 1999 | 0 | 0.016 |
| Ordenado | Selection | 1999000 | 0 | 2.849 |
| Ordenado | Insertion | 1999 | 0 | 0.014 |
| Invertido | BubbleOpt | 1998909 | 1983006 | 4.831 |
| Invertido | Selection | 1999000 | 1374 | 3.212 |
| Invertido | Insertion | 1984879 | 1983006 | 2.853 |
| Casi ordenado | BubbleOpt | 47700 | 287 | 0.079 |
| Casi ordenado | Selection | 1999000 | 16 | 2.869 |
| Casi ordenado | Insertion | *(completar fila 11)* | *(completar fila 11)* | *(completar fila 11)* |

*(Si corriste o corres de nuevo la tabla, completa la fila de `Casi ordenado` para `Insertion` con los valores exactos de tu consola).*

## Preguntas y análisis de complejidad

- **¿Cuál hace menos intercambios?** `Selection Sort`, porque hace como máximo un intercambio por pasada exterior (`1977` en Aleatorio, `1374` en Invertido y `16` en Casi ordenado), frente a cientos de miles o más de `1.983.000` en `BubbleOpt` e `Insertion`.
- **¿Cuál aprovecha mejor los datos casi ordenados?** `Insertion Sort` (y también `BubbleOpt` con salida temprana), ya que al estar casi ordenados los elementos requieren muy pocos desplazamientos/intercambios y terminan rápido (`0.014 ms` y `0.016 ms` en Ordenado con `1999` comparaciones; en Casi ordenado `BubbleOpt` baja a `47700` comparaciones y `0.079 ms`).
- **¿Cuál hace siempre la misma cantidad de comparaciones sin importar los datos?** `Selection Sort`, que realiza `1999000` comparaciones ($\frac{2000 \times 1999}{2}$) en todos los estados.
- **¿Por qué los tres son $O(n^2)$ en el peor caso aunque sus mediciones sean muy diferentes?** Porque en el peor caso (como un arreglo invertido) los tres dependen de estructuras de bucles anidados cuyo trabajo crece de forma cuadrática con `n`. Las diferencias en comparaciones, intercambios o milisegundos reflejan cómo cada algoritmo maneja los movimientos o corta pasadas, pero la tasa de crecimiento en el peor escenario sigue siendo proporcional a $n^2$.

## Estabilidad de algoritmos de ordenamiento y comparadores compuestos

### Experimento del bibliotecario (ordenar por título y luego por autor)
- Con `porAutorYTitulo`, todos los algoritmos colocan primero a **Laura Restrepo** con sus tres títulos en orden alfabético (`Delirio`, `Dulce compañía`, `La novia oscura`) y luego a **Mario Mendoza** (`Buda Blues`, `Cobro de sangre`).
- Al ordenar primero por título y luego solo por autor:
  - **Estables:** `bubbleSort` e `insertionSort` conservan el orden por título dentro de cada autor porque no reordenan elementos equivalentes (`comparar(a, b) === 0`).
  - **Inestable:** `selectionSort` no garantiza conservar el orden relativo entre elementos equivalentes al realizar intercambios no adyacentes cuando mueve el mínimo encontrado a su posición.

### Definición de estabilidad
Un algoritmo de ordenamiento es **estable** cuando, si dos elementos tienen la misma clave de ordenamiento (son equivalentes según el comparador), mantienen entre sí el mismo orden relativo que tenían antes de ordenar.

### Ejemplo en la red de bibliotecas
Imagina que el catálogo ya está ordenado por **fecha de ingreso** (los libros más antiguos primero) y el bibliotecario lo ordena por **año de publicación** para montar una vitrina histórica. Si el algoritmo es estable, los libros del mismo año conservan el orden en que llegaron a la biblioteca; si es inestable, los libros de un mismo año pueden cambiar su orden relativo de llegada.

# Catálogo Libro Abierto v0.2

Módulo de ordenamiento y laboratorio de rendimiento para el catálogo de la red de bibliotecas.

## Algoritmos y utilidades (`src/ordenamiento.js`)
- `bubbleSort(arreglo, comparar)` y `bubbleSortOptimizado(arreglo, comparar)` (sin mutar el arreglo original, con contadores de comparaciones e intercambios).
- `selectionSort(arreglo, comparar)` e `insertionSort(arreglo, comparar)`.
- Comparadores: `porAnio`, `porAutor`, `porTitulo`, `porAutorYTitulo` (con `localeCompare` y `{ sensitivity: "base" }`) y `porPrestamosDesc`.
- Función de orden superior: `invertir(comparar)`.

## Cómo ejecutar el laboratorio
Desde la carpeta del día (`dia-3`):

```bash
node src/laboratorio.js