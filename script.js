function calculateTip (){
    const billAmount = parseFloat(document.getElementById("billAmount").value);
    const serviceRating = parseFloat(document.getElementById("serviceRating").value);
    const splitCount = parseInt(document.getElementById("splitCount").value);
    const mealType = document.getElementById("mealType").value;

    const tipAmount = document.getElementById("tipAmount");
    const totalAmount = document.getElementById("totalAmount");
    const amountPerPerson = document.getElementById("amountPerPerson");

    if(isNaN(billAmount) || isNaN(serviceRating) || isNaN(splitCount)){
        tipAmount.textContent = "Please Enter Valid Numbers";
        totalAmount.textContent = "";
        amountPerPerson.textContent = "";
        return;
    }

    let tip;
    switch(serviceRating){
        case 1:
            tip = billAmount * .05;
            break;
        case 2:
            tip = billAmount * .10;
            break;
        case 3:
            tip = billAmount * .15;
            break;
        case 4:
            tip = billAmount * .20;
            break;
    }

    let totalAmountFigure = billAmount + tip;
    let amountPerPersonFigure = totalAmountFigure / splitCount;

    if(mealType === "dinner"){
        tip += 5;
        totalAmountFigure += 5;
        amountPerPersonFigure += 5;
    }

    tipAmount.textContent = `Tip: $ ${tip.toFixed(2)}`;
    totalAmount.textContent = `Tip: $ ${totalAmountFigure.toFixed(2)}`;
    amountPerPerson.textContent = `Tip: $ ${amountPerPersonFigure.toFixed(2)}`;
}

const calculateBtn = document.getElementById("calculateBtn").addEventListener("click", calculateTip);