// Carrito demostrativo: acumula cantidad y total durante la sesión.
let cantidadComprada = 0;
let totalCompra = 0;

const botonesComprar = document.querySelectorAll(".btn-comprar");
const mensajeCarrito = document.getElementById("mensaje-carrito");

botonesComprar.forEach((boton) => {
  boton.addEventListener("click", () => {
    const nombre = boton.dataset.nombre;
    const precio = Number(boton.dataset.precio);

    cantidadComprada += 1;
    totalCompra += precio;

    mensajeCarrito.textContent =
      `Agregaste: ${nombre} | Precio: Bs. ${precio} | ` +
      `Juegos agregados: ${cantidadComprada} | Total: Bs. ${totalCompra}`;
    mensajeCarrito.classList.remove("d-none");

    const textoOriginal = boton.textContent;
    boton.textContent = "Agregado ✓";
    boton.classList.remove("btn-game");
    boton.classList.add("btn-success");
    boton.disabled = true;

    setTimeout(() => {
      boton.textContent = textoOriginal;
      boton.classList.remove("btn-success");
      boton.classList.add("btn-game");
      boton.disabled = false;
    }, 1200);
  });
});
