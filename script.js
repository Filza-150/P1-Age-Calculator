let btn = document.getElementById('age_btn')

btn.addEventListener('click',()=>{
let input1 = document.getElementById('userDate').value
const recentDate = new Date();

let selectedDate = new Date(input1);
    console.log(input1);
    let year = recentDate.getFullYear();
    let month = recentDate.getMonth();
    let month2 = (month+1)
    let date = recentDate.getDate();
    console.log(year, month2, date);

    let e = input1.slice(0,4)
    // console.log(input1);
    console.log(e);
    let f = (year - e + " year")
    // console.log(f);

    let g = input1.slice(5,7)
    console.log(g);
    let h = (month2 - g)
    let h2 = (12- Math.abs(h) + " month");
    // console.log(Math.abs(h) + " month");
    
    let i = input1.slice(8,10)
    console.log(i);
    let j = (date - i)
    let j2 = (Math.abs(j) + " date");
    // console.log(Math.abs(j) + " date");
    
    // console.log(f, h2, j2);
    
    if (selectedDate < recentDate) {
    console.log(f, h2, j2);
    let result = document.getElementById("result");
    result.innerHTML = `<h2> ${f + h2 + j2} </h2>`

    } else {
        console.log("error");
        let result = document.getElementById("result");
        result.innerHTML = "<h2>error</h2>"
    }
    
})

