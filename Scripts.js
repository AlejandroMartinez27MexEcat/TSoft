const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const usuario = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if(usuario === "admin" && password === "1234"){

        alert("Bienvenido " + usuario);

        // Aquí puedes redirigir
        // window.location.href="dashboard.html";

    }else{

        alert("Usuario o contraseña incorrectos");

    }

});
