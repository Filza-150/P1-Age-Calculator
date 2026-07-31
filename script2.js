let userInput = document.getElementById("userDate");
userInput.max = new Date().toISOString().split("T")[0];
let result = document.getElementById("result");

function calculateAge() {
    let birthDate = new Date(userInput.value)

    let day = birthDate.getDate();
    let month = birthDate.getMonth() + 1;
    let year = birthDate.getFullYear();

    let today = new Date();

    let day2 = today.getDate();
    let month2 = today.getMonth() + 1;
    let year2 = today.getFullYear();

    let d3, m3, y3;
    y3 = year2 - year;

    if (month2 >= month) {
        m3 = month2 - month
    } else {
        y3--;
        m3 = 12 + month2 - month;

    }

    if (day2 >= day) {
        d3 = day2 - day;
    } else {
        m3--;
        d3 = getDaysInMonth(year, month) + day2 - day;
    }
    if (m3 < 0) {
        m3 = 11;
        y3--;
        
    }

    // console.log(y3 + " year",m3 + " month",d3 + " day");
    result.innerHTML = `you are <span> ${y3} </span> years, <span> ${m3} </span> month and <span> ${d3} </span> days old`;
    
}

function getDaysInMonth(year5, month5) {
    return new Date(year5, month5, 0).getDate();
    
}