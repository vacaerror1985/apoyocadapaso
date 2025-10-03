function Enviar(){
    alert('hola')
}

function Enviar(event){
    event.preventDefault()
    let usuario = document.getElementById('usuario').value
    let correo = document.getElementById('email').value
    let contraseña = document.getElementById('contraseña').value

    console.log(usuario+  email + password )

    localStorage.setItem('usuario',usuario)
    localStorage.setItem('email',correo)
    localStorage.setItem('password',contraseña)
   

}


function Continuar(event){
    event.preventDefault()
    let usuario = document.getElementById('usuario').value.trim()
    let correo = document.getElementById('correo').value.trim()
    let contraseña = document.getElementById('contraseña').value.trim()

    if (!usuario || !email || !password ) {
        alert('Por favor, completa todos los campos.')
        return
    }

    localStorage.setItem('usuario', usuario)
    localStorage.setItem('email', correo)
    localStorage.setItem('password', contraseña)


    window.location.href = '../Login/login.html'
}