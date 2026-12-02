function validarVentana(dias, k) {
  return (
    Array.isArray(dias) &&
    dias.length > 0 &&
    Number.isInteger(k) &&
    k > 0 &&
    k <= dias.length
  );
}

// 1. Fuerza bruta: suma cada bloque de k días desde cero -> O(n * k)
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

// 2. Ventana deslizante: suma el día que entra y resta el que sale -> O(n)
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

// 5. Dos punteros sobre precios ordenados de menor a mayor -> O(n log n) por el sort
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

module.exports = {
  mejorSemanaBruta,
  mejorSemana,
  parMasCercano,
};