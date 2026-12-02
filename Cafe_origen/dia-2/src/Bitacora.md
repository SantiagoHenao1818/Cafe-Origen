Bitácora de Análisis de Algoritmos

1. Predicción antes de medir

Antes de correr las pruebas con los contadores, mi predicción es que si multiplico el tamaño de entrada n por 10, el número total de operaciones de las tres funciones también se va a multiplicar aproximadamente por 10.

Esto pasa porque todas recorren el arreglo de ventas de principio a fin una sola vez (es decir, tienen un comportamiento lineal):

totalVendido: Recorre las n ventas una por una para ir sumando cantidad * precio. No hace comparaciones entre elementos, así que si n crece 10 veces, las visitas también van a crecer exactamente 10 veces.

ventaMayor: Toma la primera venta como referencia y luego revisa las demás haciendo una comparación en cada paso. Si n se multiplica por 10, las visitas se multiplican por 10 y las comparaciones (que son n - 1) también van a subir casi exactamente 10 veces (a 10n - 1).

totalPorCiudad: Pasa por cada una de las n ventas y revisa si la ciudad ya existe en el objeto acumulador antes de sumar. Tanto las visitas como esas comprobaciones dependen directo del tamaño del arreglo, así que al multiplicar n por 10, las operaciones van a ser 10 veces mayores.

En resumen, espero ver una relación de 10 a 1 en los resultados cuando pase de n a 10n en las mediciones.

## Comparación, clasificación y justificación

Lo que predije antes de correr las pruebas coincidió con los números que me dio `src/medir.js`: cuando `n` se multiplica por 10, la función constante se queda igual (`1x`) y las funciones que recorren el arreglo suben más o menos `10x`.

### Comparación entre predicción y resultados
* **`primeraVenta`**: predije que no cambiaría sin importar cuánto creciera `n`. En las pruebas siempre dio `1` operación (`1` en `100`, `1.000`, `10.000` y `100.000`).
* **`totalVendido`**: predije que se multiplicaría por `~10`. Los números dieron `100` → `1.000` → `10.000` → `100.000`, o sea que creció exactamente `10x` cada vez.
* **`ventaMayor`**: predije un crecimiento de `~10x`. Los resultados fueron `199` → `1.999` → `19.999` → `199.999`, que sube cerca de `10` veces en cada salto.
* **`totalPorCiudad`**: predije un crecimiento de `~10x`. Los resultados dieron `200` → `2.000` → `20.000` → `200.000`, multiplicándose por `10` en cada paso.

### Clasificación y justificación
* **`primeraVenta` — $O(1)$:**
  * *Código:* toma `ventas[0]` directo y no tiene ciclos que dependan de `n`.
  * *Números:* hace `1` operación para `100` ventas y sigue haciendo `1` operación para `100.000` ventas.
* **`totalVendido` — $O(n)$:**
  * *Código:* usa un solo ciclo que pasa una vez por cada elemento del arreglo y suma `cantidad * precio`.
  * *Números:* pasa de `100` a `1.000`, luego a `10.000` y a `100.000` operaciones, igual que `n`.
* **`ventaMayor` — $O(n)$:**
  * *Código:* toma el primer elemento y luego recorre el resto con un solo ciclo haciendo una visita y una comparación por venta.
  * *Números:* pasa de `199` a `1.999`, `19.999` y `199.999` operaciones, creciendo de forma lineal con `n`.
* **`totalPorCiudad` — $O(n)$:**
  * *Código:* recorre el arreglo con un solo ciclo y en cada venta revisa si la ciudad ya existe en el objeto acumulador para sumar el monto.
  * *Números:* pasa de `200` a `2.000`, `20.000` y `200.000` operaciones, escalando linealmente con `n`.

### ¿Por qué ninguna es $O(n^2)$?
Para que alguna fuera $O(n^2)$ tendría que haber ciclos anidados sobre las ventas (por ejemplo, comparar cada venta contra todas las demás dentro de otro ciclo). Aquí todas las funciones que recorren datos hacen un solo recorrido por el arreglo, así que su crecimiento es lineal y no cuadrático.

## Búsqueda lineal en catálogo (`buscarPorTitulo`, `buscarPorAutor`, `buscarPorPalabra`)

### Tabla de comparaciones (`buscarPorTitulo`)
| Tamaño (`n`) | Primer libro | Libro del medio | Último libro | No existe |
| :---: | :---: | :---: | :---: | :---: |
| **100** | `1` | `51` | `100` | `100` |
| **1.000** | `1` | `501` | `1.000` | `1.000` |
| **10.000** | `1` | `5.001` | `10.000` | `10.000` |

### Mejor caso, caso promedio y peor caso
- **Mejor caso — $O(1)$:** se da cuando el libro está en la primera posición (`índice 0`) y la función hace retorno temprano en `1` sola comparación sin importar qué tan grande sea `n`.
- **Caso promedio — $O(n)$ (aprox. $n/2$ comparaciones):** si el libro existe en el catálogo, en promedio se recorre cerca de la mitad de los elementos (`51` en `100`, `501` en `1.000`, `5.001` en `10.000`).
- **Peor caso — $O(n)$:** ocurre cuando el libro está en el último lugar o no existe (`100`, `1.000` y `10.000` comparaciones respectivamente), obligando a revisar todo el arreglo.

### Por qué `buscarPorAutor` recorre todo el catálogo y cuándo la búsqueda lineal es la única opción
- **`buscarPorAutor`:** un autor puede tener varios libros dispersos en distintas posiciones del arreglo y no están agrupados por autor. Si se detuviera en el primero, perdería los demás; por eso siempre revisa todos los elementos.
- **Cuándo la búsqueda lineal es la única opción posible:** cuando el arreglo no está ordenado por el criterio consultado, cuando se buscan múltiples coincidencias o coincidencias parciales de texto (`buscarPorPalabra`), o cuando no hay índices/estructuras ordenadas disponibles.

### Traza de `"Delirio"` en la muestra de 8 libros (`4` comparaciones)
1. **Índice `0` (`"Cien años de soledad"`):** no coincide $\rightarrow$ `comparaciones = 1`.
2. **Índice `1` (`"El amor en los tiempos del cólera"`):** no coincide $\rightarrow$ `comparaciones = 2`.
3. **Índice `2` (`"La hojarasca"`):** no coincide $\rightarrow$ `comparaciones = 3`.
4. **Índice `3` (`"Delirio"`):** coincide y retorna el libro con retorno temprano $\rightarrow$ `comparaciones = 4`.

## Catálogo Libro Abierto v0.1

### Modelo de datos y preparación

Cada registro tiene `id`, `titulo`, `autor`, `isbn` y `sede`. `src/catalogo.js` genera 10.000 registros base y, para el caso de prueba, agrega tres registros adicionales que comparten el ISBN, título y autor de un libro existente, pero se encuentran en distintas sedes. Se conserva el catálogo original para las búsquedas textuales y se crea una copia independiente ordenada por ISBN para las búsquedas binarias. Los ISBN iguales quedan contiguos.

### Trazas y comparaciones

Al ejecutar `node src/catalogo.js`, cada consulta imprime algoritmo, resultado y comparaciones. Las consultas de título, autor y palabra usan búsqueda lineal porque el catálogo original no está ordenado por esos campos. Autor y palabra continúan hasta el final para devolver todas las coincidencias.

Las búsquedas binarias iterativa y recursiva cuentan cada posición media inspeccionada. La búsqueda de primera ocurrencia conserva el índice cuando encuentra el ISBN y continúa hacia la mitad izquierda. Tras hallar esa posición, el recorrido inspecciona las posiciones contiguas hacia la derecha y reúne las copias; ese recorrido también se incluye en el contador. La consulta de ISBN inexistente permite observar el caso sin coincidencia.

### Tabla de comparaciones de ejemplo

Los siguientes valores se obtuvieron ejecutando el reporte con `n = 10.003` registros y tres copias extra del ISBN `9781000005000`:

| Consulta | Algoritmo | Comparaciones observadas |
| :--- | :--- | :--- |
| Título exacto (`El principito`) | Lineal | `4` |
| Autor (`Gabriel García Márquez`) | Lineal, devuelve todas | `10.003` |
| Palabra (`café`) | Lineal, devuelve todas | `10.003` |
| ISBN presente | Binaria iterativa | `1` |
| ISBN presente | Binaria recursiva | `1` |
| ISBN repetido | Primera posición + recorrido de cuatro copias | `19` (`14` binarias + `5` en el recorrido) |
| ISBN ausente | Binaria iterativa | `14` |

Traza de primera ocurrencia: índices medios inspeccionados `5001 → 2500 → 3750 → 4375 → 4688 → 4844 → 4922 → 4961 → 4981 → 4991 → 4996 → 4998 → 4999 → 5000`. La función devuelve el índice `5000`; el recorrido posterior encuentra allí cuatro registros consecutivos.

Las mediciones son específicas del catálogo determinista de ejemplo. En general, las búsquedas lineales son `O(n)`, las binarias son `O(log n)` y la enumeración de duplicados es `O(log n + k)`.

### Tabla de decisión

| Tipo de consulta | ¿Datos ordenados por ese campo? | Algoritmo elegido | Complejidad |
| :--- | :---: | :--- | :---: |
| Título exacto | No | Búsqueda lineal | `O(n)` |
| Autor exacto (todas las coincidencias) | No | Búsqueda lineal completa | `O(n)` |
| Palabra parcial del título | No | Búsqueda lineal completa | `O(n)` |
| ISBN, una copia | Sí, en la copia ordenada | Búsqueda binaria iterativa o recursiva | `O(log n)` |
| ISBN, primera copia y todas las copias consecutivas | Sí, en la copia ordenada | Binaria de primera ocurrencia y recorrido a la derecha | `O(log n + k)` |

La elección binaria se basa en el orden por ISBN, no en que los valores sean únicos. Al buscar duplicados, una búsqueda binaria convencional puede detenerse en cualquier coincidencia; el límite izquierdo encuentra la primera y permite enumerarlas en el grupo consecutivo.