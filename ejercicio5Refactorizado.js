function esMayorDeEdad(usuario) {
  return usuario.edad > 18;
}

function estaActivo(usuario) {
  return usuario.activo === true;
}

const usuario = {
  edad: 25,
  activo: true
};

if (esMayorDeEdad(usuario) && estaActivo(usuario)) {
  console.log("Acceso permitido");
}