function porAnio(a, b) {
    return a.anio - b.anio;
}

function porAutor(a, b) {
    return a.autor.localeCompare(b.autor, undefined, {
        sensitivity: "base",
    });
}

function porTitulo(a, b) {
    return a.titulo.localeCompare(b.titulo, undefined, {
        sensitivity: "base",
    });
}

function porAutorYTitulo(a, b) {
    const cmpAutor = porAutor(a, b);
    if (cmpAutor !== 0) {
        return cmpAutor;
    }
    return porTitulo(a, b);
}

function porPrestamosDesc(a, b) {
    return b.prestamos - a.prestamos;
}

function invertir(comparar) {
    return function (a, b) {
        const resultado = comparar(a, b);
        return resultado === 0 ? 0 : -resultado;
    };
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

function selectionSort(arreglo, comparar = porAnio) {
    const copia = [...arreglo];
    let comparaciones = 0;
    let intercambios = 0;

    for (let i = 0; i < copia.length - 1; i++) {
        let indiceMinimo = i;

        for (let j = i + 1; j < copia.length; j++) {
            comparaciones += 1;

            if (comparar(copia[j], copia[indiceMinimo]) < 0) {
                indiceMinimo = j;
            }
        }

        if (indiceMinimo !== i) {
            [copia[i], copia[indiceMinimo]] = [copia[indiceMinimo], copia[i]];
            intercambios += 1;
        }
    }

    return {
        ordenado: copia,
        comparaciones,
        intercambios,
    };
}

function insertionSort(arreglo, comparar = porAnio) {
    const copia = [...arreglo];
    let comparaciones = 0;
    let intercambios = 0;

    for (let i = 1; i < copia.length; i++) {
        const actual = copia[i];
        let j = i - 1;

        while (j >= 0) {
            comparaciones += 1;

            if (comparar(copia[j], actual) > 0) {
                copia[j + 1] = copia[j];
                intercambios += 1;
                j -= 1;
            } else {
                break;
            }
        }

        copia[j + 1] = actual;
    }

    return {
        ordenado: copia,
        comparaciones,
        intercambios,
    };
}

module.exports = {
    porAnio,
    porAutor,
    porTitulo,
    porAutorYTitulo,
    porPrestamosDesc,
    invertir,
    bubbleSort,
    bubbleSortOptimizado,
    selectionSort,
    insertionSort,
};