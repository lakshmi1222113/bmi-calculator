function calculateBMI() {

    let height = Number(document.getElementById("height").value);
    let weight = Number(document.getElementById("weight").value);

    const hUnit = document.getElementById("heightUnit").value;
    const wUnit = document.getElementById("weightUnit").value;

    const result = document.getElementById("result");

    if (!height || !weight) {
        result.innerHTML = "Please enter valid values";
        return;
    }

    if (hUnit === "cm") {
        height = height / 100;
    } else if (hUnit === "ft") {
        height = height * 0.3048;
    }

    if (wUnit === "lbs") {
        weight = weight * 0.453592;
    }

    const bmi = weight / (height * height);

    let category = "";
    let tip = "";

    if (bmi < 18.5) {
        category = "Underweight";
        tip = "Increase calorie intake with healthy food.";
    } 
    else if (bmi < 25) {
        category = "Normal Weight";
        tip = "Great! Keep maintaining your fitness.";
    } 
    else if (bmi < 30) {
        category = "Overweight";
        tip = "Exercise regularly and control diet.";
    } 
    else {
        category = "Obese";
        tip = "Consult a healthcare professional.";
    }

    result.innerHTML = `
        <h2>BMI: ${bmi.toFixed(2)}</h2>
        <p><b>Status:</b> ${category}</p>
        <small>${tip}</small>
    `;
}