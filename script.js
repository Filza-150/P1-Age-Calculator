let b = document.getElementById('age_btn')

b.addEventListener('click',()=>{
let a = document.getElementById('fname').value
const d = new Date();

let selectedDate = new Date(a);
    console.log(a);
    let year = d.getFullYear();
    let month = d.getMonth();
    let month2 = (month+1)
    let date = d.getDate();
    console.log(year, month2, date);

    let e = a.slice(0,4)
    // console.log(a);
    console.log(e);
    let f = (year - e + " year")
    // console.log(f);

    let g = a.slice(5,7)
    console.log(g);
    let h = (month2 - g)
    let h2 = (12- Math.abs(h) + " month");
    // console.log(Math.abs(h) + " month");
    
    let i = a.slice(8,10)
    console.log(i);
    let j = (date - i)
    let j2 = (Math.abs(j) + " date");
    // console.log(Math.abs(j) + " date");
    
    // console.log(f, h2, j2);
    
    if (selectedDate < d) {
    console.log(f, h2, j2);
    let result = document.getElementById("result");
    result.innerHTML = `<h2> ${f + h2 + j2} </h2>`

    } else {
        console.log("error");
        let result = document.getElementById("result");
        result.innerHTML = "<h2>error</h2>"
    }
    
})

