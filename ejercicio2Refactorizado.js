const DESCUENTOS = {
  premium: 0.8,
  vip: 0.7
};

function calcularDescuento(tipo, compra) {
  return compra * (DESCUENTOS[tipo] || 1);
}

console.log(calcularDescuento("vip", 100));