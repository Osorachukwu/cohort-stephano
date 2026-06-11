let contena = document.querySelector("div")

// fetch("https://jsonplaceholder.typicode.com/users")
//     .then((res) => res.json())
//     .then((data) => {
//         data.forEach((user) => {
//             contena.innerHTML += `
//         <div class="border">
//           <p class="text-lg font-bold">${user.name}</p>
//           <p>${user.email}</p>
//         </div>
        
//         `
//         })

//     })
//     .catch((err) => console.log(err))
fetch("https://fakestoreapi.com/products")
    .then((res) => res.json())
    .then((data) => {
        data.forEach((product) => {
            contena.innerHTML += `
        <div class="border">
        <img src="${product.image}" alt="" >
          <p class="text-lg font-bold">${product.title}</p>
          <p>${product.price}</p>
        </div>
        `
        })
    })
    .catch((err) => console.log(err))



console.log()


let munvers = [1,3,1,4,5,6]

for (let i = 0; i < munvers.length; 1++) {
    console.log("dhhd")
}






























function asyncFuntion1() {
    return "1 Async JS";
}
function asyncFuntion2() {
    return "2 Async JS";
}
function asyncFuntion3() {
    return "3 Async JS";
}
function asyncFuntion4() {
    return "4 Async JS";
}
function asyncFuntion5() {
    return "5 Async JS";
}

console.log(asyncFuntion3());
console.log(asyncFuntion1());
console.log(asyncFuntion2());
console.log(asyncFuntion4());
console.log(asyncFuntion5());

setTimeout(() => {
    console.log("I logged after 5 seconds");
}, 5000);