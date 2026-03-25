function calcularDescuento(tipo, compra) {
  if (tipo === "premium") {
    return compra * 0.8;
  } else if (tipo === "vip") {
    return compra * 0.7;
  } else {
    return compra;
  }
}

console.log(calcularDescuento("vip", 100));