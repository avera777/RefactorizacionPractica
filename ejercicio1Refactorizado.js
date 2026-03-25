const DESCUENTO_PREMIUM = 0.8;

function calcularTotal(usuario) {
  return aplicarDescuento(usuario);
}

function aplicarDescuento(usuario) {
  if (usuario.tipo === "premium") {
    return usuario.compra * DESCUENTO_PREMIUM;
  }

  return usuario.compra;
}

const usuario1 = {
  tipo: "premium",
  compra: 100
};

console.log("Total a pagar:", calcularTotal(usuario1));