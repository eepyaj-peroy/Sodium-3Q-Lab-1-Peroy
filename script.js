const C = 2.9978*10^8;

function onBtnInterestClicked() {
    let velocity = Number(document.getElementById("inp-velocity").value);
    let mass = Number(document.getElementById("inp-mass").value);
    let energy = mass*C^2/Math.sqrt(1/1-velocity^2/C^2);


    let output = `The kinetic energy is ${energy}`;
    document.getElementById("result").innerText = output;
}