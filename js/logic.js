
function priceTotal(){
    let total = Number(document.getElementById("total").value);
    let weight = Number(document.getElementById("weight").value);
    let international = document.getElementById("international").value === "true";
    let urgent = document.getElementById("urgent").value === "true";
    
    let extraAmount = 0

if (weight > 10) {
    extraAmount += .20
}

if (international === true ) {
    extraAmount += .10
}

if (urgent) {
    document.getElementById("urgentMessage").textContent = "The purchase is urgent"
}else{
     document.getElementById("urgentMessage").textContent = "";
}

let finalPrice = total + (total * extraAmount);

document.getElementById("priceTotal").textContent = "The total is: $" + finalPrice.toFixed(2);

}