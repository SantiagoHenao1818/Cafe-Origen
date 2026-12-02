function porAnio(a, b) {
    return a.anio - b.anio;
}

function bubbleSort(arreglo, comparar = porAnio) {
    const copia = [...arreglo];
    let comparaciones = 0;
    let intercambios = 0;

    for (let i = 0; i < copia.length; i++) {
        for (let j = 0; j < copia.length - 1 - i; j++) {
            comparaciones += 1;

            if (comparar(copia[j], copia[j + 1]) > 0) {
                [copia[j], copia[j + 1]] = [copia[j + 1], copia[j]];
                intercambios += 1;
            }
        }
    }

    return {
        ordenado: copia,
        comparaciones,
        intercambios,
    };
}

function bubbleSortOptimizado(arreglo, comparar = porAnio) {
    const copia = [...arreglo];
    let comparaciones = 0;
    let intercambios = 0;

    for (let i = 0; i < copia.length; i++) {
        let huboIntercambio = false;

        for (let j = 0; j < copia.length - 1 - i; j++) {
            comparaciones += 1;

            if (comparar(copia[j], copia[j + 1]) > 0) {
                [copia[j], copia[j + 1]] = [copia[j + 1], copia[j]];
                intercambios += 1;
                huboIntercambio = true;
            }
        }

        if (!huboIntercambio) {
            break;
        }
    }

    return {
        ordenado: copia,
        comparaciones,
        intercambios,
    };
}

const { porAnio, bubbleSort, bubbleSortOptimizado } = require("./ordenamiento");

function generarLibros(n = 1000) {
    const libros = [];
    for (let i = 0; i < n; i++) {
        // Años aleatorios entre 1900 y 2026
        const anio = Math.floor(Math.random() * (2026 - 1900 + 1)) + 1900;
        libros.push({ id: i + 1, anio });
    }
    return libros;
}

const aleatorio = generarLibros(1000);
const ordenado = [...aleatorio].sort(porAnio);
const invertido = [...ordenado].reverse();

const escenarios = [
    { estado: "Aleatorio", datos: aleatorio },
    { estado: "Ya ordenado", datos: ordenado },
    { estado: "Invertido", datos: invertido },
];

const tabla = [];

for (const esc of escenarios) {
    const resOrig = bubbleSort(esc.datos, porAnio);
    const resOpt = bubbleSortOptimizado(esc.datos, porAnio);

    tabla.push({
        Estado: esc.estado,
        "Orig Comp": resOrig.comparaciones,
        "Orig Interc": resOrig.intercambios,
        "Opt Comp": resOpt.comparaciones,
        "Opt Interc": resOpt.intercambios,
    });
}

console.table(tabla);



module.exports = {
    porAnio,
    bubbleSort,
    bubbleSortOptimizado,
};