const boton = document.getElementById('boton');
const cajas = document.querySelectorAll('div');

boton.addEventListener('click', (evento) => {
    

    
    if (document.body.style.backgroundColor !== "rgb(30, 30, 30)") {
        
        document.body.style.backgroundColor = "#1e1e1e"; 
        document.querySelector('h1').style.color = "#ffffff"; 
        boton.innerText = "VOLVER AL DISEÑO NORMAL";
        boton.style.backgroundColor = "#ffcc00"; 
        boton.style.color = "#000";

        
        cajas.forEach(caja => {
            caja.style.opacity = "0.3";
            caja.style.transition = "0.5s";
        });

    } else {
        
        document.body.style.backgroundColor = "#f9f9f9";
        document.querySelector('h1').style.color = "#333";
        boton.innerText = "MODO ENFOQUE";
        boton.style.backgroundColor = "#333";
        boton.style.color = "#fff";

        cajas.forEach(caja => {
            caja.style.opacity = "1";
        });
    }
});


cajas.forEach(caja => {
    caja.addEventListener('mouseenter', () => {
        if (document.body.style.backgroundColor === "rgb(30, 30, 30)") {
            caja.style.opacity = "1";
            caja.style.transform = "scale(1.02)";
        }
    });

    caja.addEventListener('mouseleave', () => {
        if (document.body.style.backgroundColor === "rgb(30, 30, 30)") {
            caja.style.opacity = "0.3";
            caja.style.transform = "scale(1)";
        }
    });
});