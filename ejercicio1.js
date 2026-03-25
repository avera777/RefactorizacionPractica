function calcularTotal(usuario) {
  let total = 0;

  if (usuario.tipo === "premium") {
    total = usuario.compra * 0.8;
  } else {
    total = usuario.compra;
  }

  return total;
}

const usuario1 = {
  tipo: "premium",
  compra: 100
};

console.log("Total a pagar:", calcularTotal(usuario1));