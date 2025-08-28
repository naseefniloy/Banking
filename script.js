// log in button function
document.getElementById("loginButton").addEventListener("click",function(e){
    e.preventDefault()
    const modileNumber = 12345678901
    const pinNumber = 4321
    const mobileNumberValue = document.getElementById("mobile-nuber").value
    const mobileNumberValueConverted = parseInt(mobileNumberValue)
    const pinNumerValue = document.getElementById("pin-number").value
    const pinNumerValueConverted = parseInt(pinNumerValue)
    console.log(mobileNumberValueConverted,pinNumerValueConverted)

    if(mobileNumberValueConverted === modileNumber && pinNumerValueConverted === pinNumber){
        window.location.href="./home.html"
    }
    else{
        alert("invalid credentials")
    }
})