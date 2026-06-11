let demoTagName = document.getElementsByTagName("p");
let demoClassName = document.getElementsByClassName("demo-class");
let demoId = document.getElementById("demo-id");
let demoId1 = document.getElementById("demo-id1");


// Query selector can get you elements by tagName, className or id, it selects only one element(the orst one) like the id selector... remenber to call a class name start with a dot and for id #
// let demoQuery = document.querySelector("p");
// let demoQuery = document.querySelector(".demo-class");
// let demoQueryAll = document.querySelector("#demo-id");

// let demoQueryAll = document.querySelectorAll("#demo-id");



// 💥💥💥Changing an Attribute
demoTagName[1].setAttribute("style", "color: red")
// demoTagName[1].setAttribute("class", "bg-blue-800 px-4 py-2 rounded-lg text-xl font-medium text-white m-4 shadow-lg")
demoTagName[1].removeAttribute("style")

let toggleElement = document.querySelector(".toggle-me")

let btn = document.createElement("button")
btn.textContent = "Click";
document.body.appendChild(btn)
// btn.setAttribute("class", "bg-blue-800 px-4 py-2 rounded-lg text-xl font-medium text-white m-4 shadow-lg")
btn.classList.add("bg-blue-800", "px-4", "py-2", "rounded-lg", "text-xl", "font-medium", "text-white", "m-4", "shadow-lg")
// btn.classList.remove("bg-blue-800")
btn.addEventListener("click", () => {
    toggleElement.classList.toggle("toggle-style")

})


// document.body.appendChild(foods)


console.log(btn)




console.log(demoTagName[1])
// console.log(demoClassName[0])
// console.log(demoId);
// console.log(demoQueryAll);

btn.addEventListener("click", () => {
    let foods = document.createElement("ul");
    foods.setAttribute("class", "text-xl font-medium list-disc list-inside")
    foods.innerHTML = `
 <li>Rice</li> 
 <li>Beans</li>
 <li>Beans</li>

`;
    document.body.appendChild(foods)


})

let btn2 = document.getElementsByTagName("button")[0];


// function changeColor() {
//     btn2.classList.toggle("bg-green-400")
//     console.log("CLicked")
// } 

// btn2.addEventListener("click", () => {
//     document.body.classList.toggle("bg-amber-200")
//     btn2.classList.toggle("bg-red-800")
//     console.log("Clicked")

// })
btn2.addEventListener("mouseenter", function() {
    document.body.classList.toggle("bg-amber-200")
    btn2.classList.toggle("bg-red-800")
    console.log("Clicked")

})

demoClassName[1].addEventListener("mouseenter", ()=> {
    // demoClassName[0].classList.add("bg-green-400")
    demoClassName[1].innerHTML = `<p>Mouse Over Me</p>`
})
demoClassName[1].addEventListener("mouseleave", ()=> {
    demoClassName[1].classList.remove("bg-green-400")
    demoClassName[1].innerHTML = `<p>Thank You</p>`
    
})
console.log(demoClassName[1])
