document.getElementById("add-money-btn").addEventListener("click",function(e){
    e.preventDefault()
    const bank = document.getElementById("bank").value
    const accountNumber = document.getElementById("account-number").value
    const amount = parseInt(document.getElementById("add-amount").value)
    const pin = document.getElementById("add-pin").value
    const availableBalance = parseInt(document.getElementById("available-balance").innerText)

    if(accountNumber.lenght <11){
        alert("please provide valid account number")
        return;
    }

    const toatalNewAvailableBalance = amount + availableBalance
    document.getElementById("available-balance").innerText = toatalNewAvailableBalance


})