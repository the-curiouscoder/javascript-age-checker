console.log('running...');
function age_checker() {
    let input = document.getElementById('age').value;
    let result = document.getElementById('result');
    // let resultBgColor = document.style.getElementById("result");
    let resultBgColor = result.style;
    // alert("clicked!")
    console.log("func called , running well");
    let age = Number(input);
    if (input === "") {
        result.innerHTML = "";
        resultBgColor.backgroundColor = "";
        return;
    }
    if (age > 0 && age < 14) {
        result.innerHTML = `
        <div>Age: ${age} </div>
        <div>Status: Kid</div>
        `;
        resultBgColor.backgroundColor = "blue";
    }
    else if (age >= 14 && age <= 18) {
        result.innerHTML = `
        <div>Age: ${age}</div>
        <div>Status: Adult</div>
        `;
        resultBgColor.backgroundColor = "green";

    }
    else if (age >= 15 && age < 60) {
        result.innerHTML = `
        <div>Age: ${age} </div>
        <div>Status: Minor</div>
        `;
        resultBgColor.backgroundColor = "green";

    }
    else if (age >= 60 && age <= 100) {
        result.innerHTML = `
            <div>Age: ${age} </div>
            <div>Status: Senior Citizen</div>
        `;
        resultBgColor.backgroundColor = "gray";

    } else if (age > 150) {
        result.innerHTML = `
            <div>Age: ${age} </div>
            <div>Enter a valid age please</div>
        `;
        resultBgColor.backgroundColor = "red";

    }
}