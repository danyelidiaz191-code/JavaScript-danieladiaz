const miNumerofav = document.getElementById("number");
const salida = document.getElementById("salida");
const mensaje = document.getElementById("selecione");


miNumerofav.addEventListener("input", function(){
    if (miNumerofav.value < 1 || miNumerofav.value >100){
        salida.textContent="Tiene que ser entre 1 y 100";
    }  else if (miNumerofav.value==99){
        salida.textContent="Adivinaste";
    } else if (miNumerofav.value<99){
        salida.textContent="El número tiene qué ser mayor"
    } else {
        salida.textContent="El número tiene qué ser menor"
    }
})
    
const selectorHobbies = document.getElementById("selectorHobbies");
const fotoPreview = document.getElementById("fotoPreview");

selectorHobbies.addEventListener("change", function(){
    let seleccion = selectorHobbies.value;

    if (seleccion === "pelicula"){
        fotoPreview.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBSZOWwIMFJ601O1SqIxeys0nzs0GUqVwLJmWIT0mKPg&s=10";
        fotoPreview.style.width = "550px";
    } else if (seleccion === "compartir"){
        fotoPreview.src = "https://img.magnific.com/foto-gratis/chica-haciendo-foto-amigos-jugando-cartas_23-2147718830.jpg?semt=ais_hybrid&w=740&q=80";
        fotoPreview.style.width = "550px";
    } else if (seleccion === "pasear"){
        fotoPreview.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQCog9fbBj4tgjeL_SA1ZL2_6THnR94ZjgtI9XEPFZkw&s=10";
        fotoPreview.style.width = "550px";
    } else {
        fotoPreview.src = "";
        fotoPreview.style.width = "760px";
    }
});

const btnMensaje = document.getElementById("btnMensaje");

btnMensaje.addEventListener("click", function(){
    alert("hola profee");
});




