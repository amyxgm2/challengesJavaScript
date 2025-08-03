function sharePizza(totalSlices, numberOfPeople) {
    let slicesPerPerson = totalSlices / numberOfPeople;
    let numDecimal = slicesPerPerson.toFixed(2);

    function displayMessage() {
        console.log("Each person gets " + numDecimal + " slices of pizza; from our " + totalSlices + " slice pizza")
    }

    return displayMessage;
}