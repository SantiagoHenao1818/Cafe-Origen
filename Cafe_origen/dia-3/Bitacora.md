## Traza de las dos primeras pasadas de Bubble Sort (muestra de 8 años: 1924 a 2007)

Años iniciales (8 elementos): `[1985, 1924, 2007, 1950, 1999, 1940, 1972, 1961]`

### Pasada 1 (`i = 0`, revisa índices `j = 0` hasta `6`)
* Compara `1985` y `1924` → `1985 > 1924` → intercambia → `[1924, 1985, 2007, 1950, 1999, 1940, 1972, 1961]`
* Compara `1985` y `2007` → `1985 > 2007` es falso → no intercambia
* Compara `2007` y `1950` → `2007 > 1950` → intercambia → `[1924, 1985, 1950, 2007, 1999, 1940, 1972, 1961]`
* Compara `2007` y `1999` → `2007 > 1999` → intercambia → `[1924, 1985, 1950, 1999, 2007, 1940, 1972, 1961]`
* Compara `2007` y `1940` → `2007 > 1940` → intercambia → `[1924, 1985, 1950, 1999, 1940, 2007, 1972, 1961]`
* Compara `2007` y `1972` → `2007 > 1972` → intercambia → `[1924, 1985, 1950, 1999, 1940, 1972, 2007, 1961]`
* Compara `2007` y `1961` → `2007 > 1961` → intercambia → `[1924, 1985, 1950, 1999, 1940, 1972, 1961, 2007]`
* **Fin de Pasada 1:** el mayor (`2007`) ya quedó en su posición final al extremo derecho.

### Pasada 2 (`i = 1`, revisa índices `j = 0` hasta `5`)
* Compara `1924` y `1985` → no intercambia
* Compara `1985` y `1950` → `1985 > 1950` → intercambia → `[1924, 1950, 1985, 1999, 1940, 1972, 1961, 2007]`
* Compara `1985` y `1999` → no intercambia
* Compara `1999` y `1940` → `1999 > 1940` → intercambia → `[1924, 1950, 1985, 1940, 1999, 1972, 1961, 2007]`
* Compara `1999` y `1972` → `1999 > 1972` → intercambia → `[1924, 1950, 1985, 1940, 1972, 1999, 1961, 2007]`
* Compara `1999` y `1961` → `1999 > 1961` → intercambia → `[1924, 1950, 1985, 1940, 1972, 1961, 1999, 2007]`
* **Fin de Pasada 2:** `1999` queda colocado antes de `2007` (y al terminar todas las pasadas, la muestra queda ordenada de `1924` a `2007`).

## Medición con 1.000 libros: `bubbleSort` vs. `bubbleSortOptimizado`

Al probar con `1.000` libros en tres estados (aleatorio, ya ordenado e invertido):

* **Estado ya ordenado (Mejor caso de la optimizada — $O(n)$):** `bubbleSortOptimizado` realiza `n - 1` (`999`) comparaciones y `0` intercambios en la primera pasada, deteniéndose temprano. La versión sin optimizar hace todas las comparaciones (`499.500`) de todas formas.
* **Estado invertido (Peor caso — $O(n^2)$):** se necesitan intercambios en casi cada paso, alcanzando el máximo de pares (`499.500` comparaciones y `499.500` intercambios para `n = 1.000`).
* **Estado aleatorio ($O(n^2)$ en el peor/caso cuadrático):** hace las mismas `499.500` comparaciones y una cantidad intermedia de intercambios según qué tan desordenados vengan los años.