const form = document.querySelector('form')
// this use case will give empty value
// const weight = parseInt(document.querySelector('#weight').value)

form.addEventListener('submit', function(e) {
    e.preventDefault();

const height = parseInt(document.querySelector('#height').value)
const weight = parseInt(document.querySelector('#weight').value)
const results = document.querySelector('#results')

if (height === " " || height < 0 || isNaN(height)) {
    results.innerHTML = `Please give valid height ${height}`
} else if (weight === " " || weight < 0 || isNaN(weight)) {
    results.innerHTML = `Please give valid weight ${weight}`
} else {
    const bmi = (weight / ((height / 100) ** 2)).toFixed(2);
    let status = "";
    if (bmi < 18.6 ) {
        status = "Underweight"
    } else if (bmi >= 18.6 && bmi <= 24.9) {
        status = "Normal Range"
    } else {
        status = "Over weight"
    }
    results.innerHTML = `<span>Your BMI: <b>${bmi}</b></span><br>
    <span> Status: <b> ${status} </b> </span>`;

}
})