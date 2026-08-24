"use strict";

// Expresiones reutilizadas en los dos formularios.
const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const patronTelefonoChileno = /^(?:\+?56)?\s?9\s?\d{4}\s?\d{4}$/;
const patronContrasena = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

function mostrarError(input, mensaje) {
  const error = document.getElementById(`error-${input.id}`);
  if (error) error.textContent = mensaje;
  input.setAttribute("aria-invalid", mensaje ? "true" : "false");
}

function limpiarError(input) {
  mostrarError(input, "");
}

function mostrarMensaje(contenedor, texto, tipo) {
  contenedor.textContent = texto;
  contenedor.className = `mensaje ${tipo === "exito" ? "mensaje-exito" : "mensaje-error"}`;
  contenedor.hidden = false;
}

// Actualiza automáticamente el año del footer.
document.querySelectorAll(".anio-actual").forEach((elemento) => {
  elemento.textContent = new Date().getFullYear();
});

// Carrito demostrativo: se mantiene mientras la pestaña esté abierta.
const botonesCarrito = document.querySelectorAll(".agregar-carrito");
const contadorCarrito = document.getElementById("contador-carrito");
const mensajeCarrito = document.getElementById("mensaje-carrito");
let cantidadCarrito = 0;

botonesCarrito.forEach((boton) => {
  boton.addEventListener("click", () => {
    cantidadCarrito += 1;
    contadorCarrito.textContent = cantidadCarrito;
    mensajeCarrito.textContent = `“${boton.dataset.producto}” fue agregado al carrito.`;
    mensajeCarrito.hidden = false;
  });
});

// Validación del registro.
const formularioRegistro = document.getElementById("formulario-registro");

if (formularioRegistro) {
  const nombre = document.getElementById("nombre");
  const correo = document.getElementById("correo");
  const telefono = document.getElementById("telefono");
  const comuna = document.getElementById("comuna");
  const contrasena = document.getElementById("contrasena");
  const confirmarContrasena = document.getElementById("confirmar-contrasena");
  const terminos = document.getElementById("terminos");
  const mensajeRegistro = document.getElementById("mensaje-registro");

  formularioRegistro.querySelectorAll("input").forEach((input) => {
    input.addEventListener("input", () => limpiarError(input));
    input.addEventListener("change", () => limpiarError(input));
  });

  formularioRegistro.addEventListener("submit", (evento) => {
    evento.preventDefault();
    mensajeRegistro.hidden = true;
    let formularioValido = true;

    if (nombre.value.trim().length < 3) {
      mostrarError(nombre, "Ingresa un nombre de al menos 3 caracteres.");
      formularioValido = false;
    }
    if (!patronCorreo.test(correo.value.trim())) {
      mostrarError(correo, "Ingresa un correo electrónico válido.");
      formularioValido = false;
    }
    if (!patronTelefonoChileno.test(telefono.value.trim())) {
      mostrarError(telefono, "Ingresa un celular chileno, por ejemplo +56 9 1234 5678.");
      formularioValido = false;
    }
    if (!comuna.value.trim()) {
      mostrarError(comuna, "Ingresa tu región o comuna.");
      formularioValido = false;
    }
    if (!patronContrasena.test(contrasena.value)) {
      mostrarError(contrasena, "Usa 8 caracteres como mínimo, con mayúscula, minúscula y número.");
      formularioValido = false;
    }
    if (!confirmarContrasena.value || confirmarContrasena.value !== contrasena.value) {
      mostrarError(confirmarContrasena, "Las contraseñas deben coincidir.");
      formularioValido = false;
    }
    if (!terminos.checked) {
      mostrarError(terminos, "Debes aceptar los términos para registrarte.");
      formularioValido = false;
    }

    if (!formularioValido) {
      formularioRegistro.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    // Nunca se guarda la contraseña.
    const usuario = { nombre: nombre.value.trim(), correo: correo.value.trim().toLowerCase() };
    localStorage.setItem("usuarioNovaTech", JSON.stringify(usuario));
    mostrarMensaje(mensajeRegistro, `Registro exitoso. ¡Bienvenido/a, ${usuario.nombre}!`, "exito");
    formularioRegistro.reset();
    formularioRegistro.querySelectorAll("input").forEach(limpiarError);
  });
}

// Inicio de sesión simulado: compara solo el correo registrado.
const formularioLogin = document.getElementById("formulario-login");

if (formularioLogin) {
  const correoLogin = document.getElementById("correo-login");
  const contrasenaLogin = document.getElementById("contrasena-login");
  const mensajeLogin = document.getElementById("mensaje-login");

  formularioLogin.querySelectorAll("input").forEach((input) => {
    input.addEventListener("input", () => limpiarError(input));
  });

  formularioLogin.addEventListener("submit", (evento) => {
    evento.preventDefault();
    mensajeLogin.hidden = true;
    let formularioValido = true;

    if (!correoLogin.value.trim()) {
      mostrarError(correoLogin, "El correo electrónico es obligatorio.");
      formularioValido = false;
    } else if (!patronCorreo.test(correoLogin.value.trim())) {
      mostrarError(correoLogin, "Ingresa un correo electrónico válido.");
      formularioValido = false;
    }
    if (!contrasenaLogin.value) {
      mostrarError(contrasenaLogin, "La contraseña es obligatoria.");
      formularioValido = false;
    }
    if (!formularioValido) return;

    let usuarioGuardado = null;
    try {
      usuarioGuardado = JSON.parse(localStorage.getItem("usuarioNovaTech"));
    } catch (error) {
      localStorage.removeItem("usuarioNovaTech");
    }

    if (usuarioGuardado && usuarioGuardado.correo === correoLogin.value.trim().toLowerCase()) {
      mostrarMensaje(mensajeLogin, `Inicio de sesión simulado correctamente. Hola, ${usuarioGuardado.nombre}.`, "exito");
      formularioLogin.reset();
    } else {
      mostrarMensaje(mensajeLogin, "El correo no está registrado. Crea una cuenta antes de ingresar.", "error");
    }
  });
}
