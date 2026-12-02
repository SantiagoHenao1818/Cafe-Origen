const {
    porAnio,
    porAutor,
    porTitulo,
    porAutorYTitulo,
    porPrestamosDesc,
    invertir,
    bubbleSortOptimizado,
    selectionSort,
    insertionSort,
} = require("./ordenamiento");

function generarLibros(n = 2000) {
    const libros = [];
    for (let i = 0; i < n; i++) {
        const anio = Math.floor(Math.random() * (2026 - 1900 + 1)) + 1900;
        libros.push({ id: i + 1, anio });
    }
    return libros;
}

function casiOrdenado(n = 2000, cambios = 10) {
    const baseOrdenada = generarLibros(n).sort(porAnio);
    const copia = [...baseOrdenada];
    const total = copia.length;
    if (total < 2 || cambios <= 0) return copia;

    const inicioVentana = Math.max(0, total - Math.min(cambios * 2, total));

    for (let k = 0; k < cambios; k++) {
        const i = inicioVentana + (k % (total - inicioVentana));
        const j = total - 1 - (k % (total - inicioVentana));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
}

const aleatorio = generarLibros(2000);
const ordenado = [...aleatorio].sort(porAnio);
const invertido = [...ordenado].reverse();
const casiOrd = casiOrdenado(2000, 15);

const estados = [
    { nombre: "Aleatorio", datos: aleatorio },
    { nombre: "Ordenado", datos: ordenado },
    { nombre: "Invertido", datos: invertido },
    { nombre: "Casi ordenado", datos: casiOrd },
];

const algoritmos = [
    { nombre: "BubbleOpt", fn: bubbleSortOptimizado },
    { nombre: "Selection", fn: selectionSort },
    { nombre: "Insertion", fn: insertionSort },
];

const resultados = [];

for (const est of estados) {
    for (const alg of algoritmos) {
        const inicio = performance.now();
        const res = alg.fn(est.datos, porAnio);
        const fin = performance.now();

        resultados.push({
            Estado: est.nombre,
            Algoritmo: alg.nombre,
            Comparaciones: res.comparaciones,
            Intercambios: res.intercambios,
            TiempoMs: Number((fin - inicio).toFixed(3)),
        });
    }
}

const catalogo = [
    { autor: "Laura Restrepo", titulo: "Delirio", anio: 2004, prestamos: 38 },
    { autor: "Mario Mendoza", titulo: "Cobro de sangre", anio: 2004, prestamos: 52 },
    { autor: "Laura Restrepo", titulo: "Dulce compañía", anio: 1995, prestamos: 45 },
    { autor: "Mario Mendoza", titulo: "Buda Blues", anio: 2009, prestamos: 29 },
    { autor: "Laura Restrepo", titulo: "La novia oscura", anio: 1999, prestamos: 61 },
];

console.log("=== 1. Comparador compuesto (porAutorYTitulo) ===");
console.table(bubbleSortOptimizado(catalogo, porAutorYTitulo).ordenado);
console.table(selectionSort(catalogo, porAutorYTitulo).ordenado);
console.table(insertionSort(catalogo, porAutorYTitulo).ordenado);

console.log("=== 2. Método del bibliotecario (1° porTitulo, 2° porAutor) ===");
const paso1Bubble = bubbleSortOptimizado(catalogo, porTitulo).ordenado;
console.log("BubbleOpt (estable):");
console.table(bubbleSortOptimizado(paso1Bubble, porAutor).ordenado);

const paso1Insertion = insertionSort(catalogo, porTitulo).ordenado;
console.log("Insertion (estable):");
console.table(insertionSort(paso1Insertion, porAutor).ordenado);

const paso1Selection = selectionSort(catalogo, porTitulo).ordenado;
console.log("Selection (inestable):");
console.table(selectionSort(paso1Selection, porAutor).ordenado);

console.log("=== 3. Préstamos desc y invertir(porAnio) ===");
console.table(insertionSort(catalogo, porPrestamosDesc).ordenado);
console.table(insertionSort(catalogo, invertir(porAnio)).ordenado);

console.log("=== 4. Rendimiento 2.000 libros ===");
console.table(resultados);