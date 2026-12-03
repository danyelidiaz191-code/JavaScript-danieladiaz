/* const transporte = document.getElementById("transpote");
const respuesta = document.getElementById("respuesta");

transporte.addEventListener("change", function () {
    respuesta.textContent = 
"Opción selecionada :" + transpote.value; } 
); */

/* selecPrioridad.addEventListener("change", function(){ 
    let opcion = selecPrioridad.value;

    if (opcion === "domicilio"){
        salida.textContent = "Entrega estimada: 2 dí";

    }else if (opcion === "Tienda"){
        salida.textContent = "Puede recoger hoy.";
         
    }else {
        salida.textContent = "seleccione una opción.";
    }
}); */

const selecPrioridad =
document.getElementById("prioridad");
const mensajes =
document.getElementById("mensajes");

const mensajes = {
    baja : "Puede esperar"
    media : "Atender aproximadamente",
    alta : "Atención prioritaria"
};

selecPrioridad.addEventListener("change", () =>{
    const valor = selecPrioridad.value;
    mensajes.textContent = mensajes[valor];
});
