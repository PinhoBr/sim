function val(){
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;



    if (email == "") {
        window.alert("Insira um email válido.") ;
        return false;
    }

    if (password == "") {
        window.alert("Senha vazia")  ;
        return false;
    }

    
        window.alert("Login realizado com sucesso!");
        return true;
    
}