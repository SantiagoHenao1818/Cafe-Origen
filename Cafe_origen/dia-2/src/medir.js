const { generarVentas } = require("./generador");

function primeraVenta(ventas, contador = { visitas: 0, comparaciones: 0 }) {
    if (!Array.isArray(ventas) || ventas.length === 0) {
        return null;
    }

    contador.visitas += 1;
    return ventas[0];
}

function totalVendido(ventas, contador = { visitas: 0, comparaciones: 0 }) {
    let total = 0;

    for (const venta of ventas) {
        contador.visitas += 1;
        total += venta.cantidad * venta.precio;
    }

    return total;
}

function ventaMayor(ventas, contador = { visitas: 0, comparaciones: 0 }) {
    if (!Array.isArray(ventas) || ventas.length === 0) {
        return null;
    }

    let mayor = ventas[0];
    contador.visitas += 1;

    for (let i = 1; i < ventas.length; i++) {
        contador.visitas += 1;
        const actual = ventas[i];

        const montoActual = actual.cantidad * actual.precio;
        const montoMayor = mayor.cantidad * mayor.precio;

        contador.comparaciones += 1;
        if (montoActual > montoMayor) {
            mayor = actual;
        }
    }

    return mayor;
}

function totalPorCiudad(ventas, contador = { visitas: 0, comparaciones: 0 }) {
    const totales = {};

    for (const venta of ventas) {
        contador.visitas += 1;
        const monto = venta.cantidad * venta.precio;

        contador.comparaciones += 1;
        if (!Object.prototype.hasOwnProperty.call(totales, venta.ciudad)) {
            totales[venta.ciudad] = 0;
        }

        totales[venta.ciudad] += monto;
    }

    return totales;
}

function validarVentana(dias, k) {
    return (
        Array.isArray(dias) &&
        dias.length > 0 &&
        Number.isInteger(k) &&
        k > 0 &&
        k <= dias.length
    );
}

function mejorSemanaBruta(dias, k = 7) {
    if (!validarVentana(dias, k)) {
        return null;
    }

    let mejorTotal = -Infinity;
    let diaInicio = 0;

    for (let i = 0; i <= dias.length - k; i++) {
        let suma = 0;
        for (let j = i; j < i + k; j++) {
            suma += dias[j];
        }

        if (suma > mejorTotal) {
            mejorTotal = suma;
            diaInicio = i;
        }
    }

    return { total: mejorTotal, diaInicio };
}

function mejorSemana(dias, k = 7) {
    if (!validarVentana(dias, k)) {
        return null;
    }

    let sumaActual = 0;
    for (let i = 0; i < k; i++) {
        sumaActual += dias[i];
    }

    let mejorTotal = sumaActual;
    let diaInicio = 0;

    for (let i = k; i < dias.length; i++) {
        sumaActual += dias[i] - dias[i - k];

        if (sumaActual > mejorTotal) {
            mejorTotal = sumaActual;
            diaInicio = i - k + 1;
        }
    }

    return { total: mejorTotal, diaInicio };
}

function parMasCercano(precios, presupuesto) {
    if (!Array.isArray(precios) || precios.length < 2 || typeof presupuesto !== "number") {
        return null;
    }

    const valores = precios
        .map((item) => (typeof item === "number" ? item : item?.precio))
        .filter((valor) => typeof valor === "number" && !Number.isNaN(valor));

    if (valores.length < 2) {
        return null;
    }

    const ordenados = [...valores].sort((a, b) => a - b);
    let izq = 0;
    let der = ordenados.length - 1;
    let mejorPar = null;
    let mejorSuma = -Infinity;

    while (izq < der) {
        const suma = ordenados[izq] + ordenados[der];

        if (suma <= presupuesto) {
            if (suma > mejorSuma) {
                mejorSuma = suma;
                mejorPar = [ordenados[izq], ordenados[der]];
            }
            izq += 1;
        } else {
            der -= 1;
        }
    }

    return mejorPar;
}

function ejecutarMediciones() {
    const tamanos = [100, 1000, 10000, 100000];
    const resultados = [];

    for (const n of tamanos) {
        const ventas = generarVentas(n);

        const cPrimera = { visitas: 0, comparaciones: 0 };
        primeraVenta(ventas, cPrimera);

        const cTotal = { visitas: 0, comparaciones: 0 };
        totalVendido(ventas, cTotal);

        const cMayor = { visitas: 0, comparaciones: 0 };
        ventaMayor(ventas, cMayor);

        const cCiudad = { visitas: 0, comparaciones: 0 };
        totalPorCiudad(ventas, cCiudad);

        resultados.push({
            n,
            "primeraVenta (ops)": cPrimera.visitas + cPrimera.comparaciones,
            "totalVendido (ops)": cTotal.visitas + cTotal.comparaciones,
            "ventaMayor (ops)": cMayor.visitas + cMayor.comparaciones,
            "totalPorCiudad (ops)": cCiudad.visitas + cCiudad.comparaciones,
        });
    }

    console.table(resultados);
}

function ejecutarPruebasVentanaYPares() {
    const ventasDiarias = [
        320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
        480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
        710, 380, 360, 440, 500, 590, 650, 720, 400, 370,
    ];

    const sepBruta = mejorSemanaBruta(ventasDiarias, 7);
    const sepVentana = mejorSemana(ventasDiarias, 7);
    console.log("Septiembre bruta:", sepBruta);
    console.log("Septiembre ventana:", sepVentana);
    console.log("Caso borde k > dias.length:", mejorSemana(ventasDiarias, 40));

    const dias100k = Array.from(
        { length: 100000 },
        () => Math.floor(Math.random() * 600) + 200
    );

    console.time("mejorSemanaBruta 100k");
    const rBruta100k = mejorSemanaBruta(dias100k, 7);
    console.timeEnd("mejorSemanaBruta 100k");

    console.time("mejorSemana 100k");
    const rVentana100k = mejorSemana(dias100k, 7);
    console.timeEnd("mejorSemana 100k");

    console.log(
        "Coinciden en 100.000 días:",
        rBruta100k.total === rVentana100k.total &&
            rBruta100k.diaInicio === rVentana100k.diaInicio
    );

    const preciosCatalogo = [18000, 26000, 35000, 42000, 45000, 79000, 95000, 120000];
    console.log("Presupuesto 100.000:", parMasCercano(preciosCatalogo, 100000));
    console.log("Presupuesto 140.000:", parMasCercano(preciosCatalogo, 140000));
    console.log("Presupuesto 40.000:", parMasCercano(preciosCatalogo, 40000));
}

ejecutarMediciones();
ejecutarPruebasVentanaYPares();