const ventas = require("./Datos.js");
const {
  totalVendido,
  unidadesVendidas,
  ventasPorCiudad,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  totalCiudadCadena,
  totalCiudadUnaPasada,
  clientesRecurrentes,
} = require("../src/analitica.js");

const ordenAntes = JSON.stringify(ventas);

function comparar(nombre, a, b) {
  console.log(`${nombre}: ${a === b ? "OK" : "DIFERENTE"}`);
}

comparar("totalVendido vs totalVendidoM", totalVendido(ventas), totalVendidoM(ventas));
comparar("unidadesVendidas vs unidadesVendidasM", unidadesVendidas(ventas), unidadesVendidasM(ventas));
comparar(
  "ventasPorCiudad vs ventasPorCiudadM (Medellín)",
  ventasPorCiudad(ventas, "Medellín"),
  ventasPorCiudadM(ventas, "Medellín")
);
comparar(
  "ventasPorCiudad vs ventasPorCiudadM (Bogotá)",
  ventasPorCiudad(ventas, "Bogotá"),
  ventasPorCiudadM(ventas, "Bogotá")
);
comparar(
  "totalCiudadCadena vs totalCiudadUnaPasada (Medellín)",
  totalCiudadCadena(ventas, "Medellín"),
  totalCiudadUnaPasada(ventas, "Medellín")
);
comparar(
  "totalCiudadCadena vs totalCiudadUnaPasada (Bogotá)",
  totalCiudadCadena(ventas, "Bogotá"),
  totalCiudadUnaPasada(ventas, "Bogotá")
);

const ordenDespues = JSON.stringify(ventas);
console.log("ventas sin mutar:", ordenAntes === ordenDespues ? "OK" : "DIFERENTE");

// Comprobación con 10.000 ventas
const ciudadesPrueba = ["Medellín", "medellín", "Medellín ", "Bogotá", "Bogotá ", "Cali", "Pereira"];
const productosPrueba = ["Café Origen", "Prensa Francesa", "Chemex", "Molino Manual"];

function generarVentas10k(n = 10000) {
  const lista = [];
  for (let i = 0; i < n; i++) {
    lista.push({
      id: i + 1,
      fecha: "2026-09-01",
      cliente: `C0${(i % 8) + 1}`,
      producto: productosPrueba[i % productosPrueba.length],
      ciudad: ciudadesPrueba[i % ciudadesPrueba.length],
      cantidad: (i % 5) + 1,
      precio: 25000 + (i % 4) * 10000,
    });
  }
  return lista;
}

const ventas10k = generarVentas10k(10000);
const antes10k = JSON.stringify(ventas10k);

comparar(
  "10.000 ventas: totalCiudadCadena vs totalCiudadUnaPasada (Medellín)",
  totalCiudadCadena(ventas10k, "Medellín"),
  totalCiudadUnaPasada(ventas10k, "Medellín")
);
comparar(
  "10.000 ventas: totalCiudadCadena vs totalCiudadUnaPasada (Bogotá)",
  totalCiudadCadena(ventas10k, "Bogotá"),
  totalCiudadUnaPasada(ventas10k, "Bogotá")
);

console.log("ventas10k sin mutar:", antes10k === JSON.stringify(ventas10k) ? "OK" : "DIFERENTE");

// Clientes recurrentes (Día 1 + benchmark 1.000 a 16.000)
console.log("clientesRecurrentes (Día 1):", clientesRecurrentes(ventas));

function generarVentasRecurrentes(n) {
  const clientes = Array.from(
    { length: Math.max(10, Math.floor(n / 4)) },
    (_, idx) => `C${String(idx + 1).padStart(3, "0")}`
  );
  const lista = [];
  for (let i = 0; i < n; i++) {
    lista.push({
      id: i + 1,
      fecha: "2026-09-01",
      cliente: clientes[i % clientes.length],
      producto: "Café Origen",
      ciudad: "Medellín",
      cantidad: 1,
      precio: 40000,
    });
  }
  return lista;
}

for (const n of [1000, 2000, 4000, 8000, 16000]) {
  const lote = generarVentasRecurrentes(n);
  const etiqueta = `clientesRecurrentes n=${n}`;
  console.time(etiqueta);
  const encontrados = clientesRecurrentes(lote);
  console.timeEnd(etiqueta);
  console.log(`  -> total recurrentes (n=${n}): ${encontrados.length}`);
}