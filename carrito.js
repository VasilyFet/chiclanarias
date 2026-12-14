
document.addEventListener("DOMContentLoaded", function () {

    // PRODUCTO BUBA
    const producto = {
        nombre: "BUBA - Caja de 20 chicles",
        precio: 1.40
    };

    const TIPO_IGIC = 0.03;

    // CARRITO
    let carrito = [];
    let cantidadTotal = 0;

    // ELEMENTOS HTML
    const botonAnadir = document.getElementById("anadir-carrito");
    const botonAbrir = document.getElementById("abrir-carrito");
    const botonCerrar = document.getElementById("cerrar-carrito");

    const overlay = document.getElementById("carrito-overlay");
    const contenido = document.getElementById("carrito-contenido");

    const contador = document.getElementById("contador-carrito");
    const totalCarrito = document.getElementById("total-carrito");

    const botonFinalizar = document.getElementById("finalizar-compra");

    // COMPROBAR ELEMENTOS
    if (
        !botonAnadir || !botonAbrir || !botonCerrar ||
        !overlay || !contenido || !contador ||
        !totalCarrito || !botonFinalizar
    ) {
        console.error("Error: falta algún elemento HTML del carrito.");
        return;
    }

    // CREAR ESPACIO PARA EL DESGLOSE DEL IGIC
    const desglose = document.createElement("div");
    desglose.id = "igic-desglose";
    desglose.className = "igic-desglose";

    totalCarrito.parentElement.insertAdjacentElement(
        "afterend",
        desglose
    );

    // AÑADIR PRODUCTO
    botonAnadir.addEventListener("click", function () {

        const productoExistente = carrito.find(
            item => item.nombre === producto.nombre
        );

        if (productoExistente) {
            productoExistente.cantidad++;
        } else {
            carrito.push({
                ...producto,
                cantidad: 1
            });
        }

        actualizarCarrito();
        abrirCarrito();
    });

    // ACTUALIZAR CARRITO
    function actualizarCarrito() {

        contenido.innerHTML = "";

        cantidadTotal = 0;
        let totalCentimos = 0;

        if (carrito.length === 0) {
            contenido.innerHTML =
                '<p class="carrito-vacio">Tu carrito está vacío.</p>';
        }

        carrito.forEach((item, indice) => {

            cantidadTotal += item.cantidad;

            const precioCentimos = Math.round(item.precio * 100);
            const subtotalCentimos = precioCentimos * item.cantidad;

            totalCentimos += subtotalCentimos;

            contenido.innerHTML += `
                <div class="carrito-item">

                    <div>
                        <h3>${item.nombre}</h3>

                        <p>${(precioCentimos / 100).toFixed(2)} € / caja</p>
                        <p>20 chicles · IGIC incluido</p>

                        <div class="cantidad-controles">

                            <button onclick="cambiarCantidad(${indice}, -1)">
                                -
                            </button>

                            <span>${item.cantidad}</span>

                            <button onclick="cambiarCantidad(${indice}, 1)">
                                +
                            </button>

                        </div>

                        <button
                            class="eliminar-producto"
                            onclick="eliminarProducto(${indice})">
                            Eliminar
                        </button>
                    </div>

                    <strong>${(subtotalCentimos / 100).toFixed(2)} €</strong>

                </div>
            `;
        });

        // DESGLOSE DEL IGIC INCLUIDO
        const baseCentimos = Math.round(
            totalCentimos / (1 + TIPO_IGIC)
        );

        const igicCentimos = totalCentimos - baseCentimos;

        const euros = centimos =>
            (centimos / 100).toFixed(2) + " €";

        contador.textContent = cantidadTotal;

        totalCarrito.textContent = euros(totalCentimos);

        desglose.innerHTML = `
            <div>
                <span>Base imponible</span>
                <strong>${euros(baseCentimos)}</strong>
            </div>

            <div>
                <span>IGIC (3 %)</span>
                <strong>${euros(igicCentimos)}</strong>
            </div>

            <div class="igic-total">
                <span>Total (IGIC incluido)</span>
                <strong>${euros(totalCentimos)}</strong>
            </div>
        `;
    }

    // CAMBIAR CANTIDAD
    window.cambiarCantidad = function (indice, cambio) {

        if (!carrito[indice]) return;

        carrito[indice].cantidad += cambio;

        if (carrito[indice].cantidad <= 0) {
            carrito.splice(indice, 1);
        }

        actualizarCarrito();
    };

    // ELIMINAR PRODUCTO
    window.eliminarProducto = function (indice) {

        carrito.splice(indice, 1);

        actualizarCarrito();
    };

    // ABRIR CARRITO
    function abrirCarrito() {
        overlay.classList.add("visible");
    }

    // CERRAR CARRITO
    function cerrarCarrito() {
        overlay.classList.remove("visible");
    }

    botonAbrir.addEventListener("click", abrirCarrito);
    botonCerrar.addEventListener("click", cerrarCarrito);

    // CERRAR AL PULSAR FUERA DEL PANEL
    overlay.addEventListener("click", function (evento) {

        if (evento.target === overlay) {
            cerrarCarrito();
        }

    });

    // FINALIZAR COMPRA (SIMULACIÓN)
    botonFinalizar.addEventListener("click", function () {

        if (carrito.length === 0) {
            alert("Tu carrito está vacío.");
            return;
        }

        alert(
            "¡Gracias por elegir CHICLANARIA!\n\n" +
            "Tu compra de BUBA se ha simulado correctamente.\n\n" +
            "Este es un proyecto académico y no se ha realizado ningún pago."
        );

        carrito = [];
        actualizarCarrito();
        cerrarCarrito();

    });

    // OCULTAR Y MOSTRAR CABECERA AL HACER SCROLL
    let ultimoScroll = 0;

    window.addEventListener("scroll", function () {

        const header = document.querySelector(".header");

        if (!header) return;

        const scrollActual = window.scrollY;

        if (scrollActual > ultimoScroll && scrollActual > 100) {
            header.classList.add("oculto");
        } else {
            header.classList.remove("oculto");
        }

        ultimoScroll = scrollActual;

    });

    // INICIAR CARRITO
    actualizarCarrito();

});

