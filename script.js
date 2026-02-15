const mInput = document.getElementById('meters');
const uSelect = document.getElementById('unit-select');
const rVal = document.getElementById('result-val');
const uText = document.getElementById('unit-text');

function performConversion() {
    let meters = mInput.value;
    let factor = uSelect.value;
    let selectedOption = uSelect.options[uSelect.selectedIndex].text;
    let objectName = selectedOption.split(' (')[0];

    if (meters > 0) {
        let calculation = meters / factor;
        let finalResult = Math.round(calculation * 10) / 10;

        rVal.innerText = finalResult;
        uText.innerText = objectName;
    } else {
        rVal.innerText = "0.0";
        uText.innerText = "Units";
    }
}
mInput.oninput = performConversion;
uSelect.onchange = performConversion;