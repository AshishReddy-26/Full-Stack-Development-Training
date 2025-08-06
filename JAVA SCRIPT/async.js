//https://fakestoreapi.com/products
//https://jsonplaceholder.typicode.com/posts/1/comments
//https://v2.jokeapi.dev/joke/Programming
// const jokeApi=()=>{
// res=fetch("https://v2.jokeapi.dev/joke/Programming")
// .then((response)=>response.json())
// .then((data)=>console.log(data));
// };
// jokeApi();
/*const jokeApi_1=async()=>{
    const response=await fetch("https://v2.jokeapi.dev/joke/Programming");
    const data=await response.json();
    console.log(data);
    joke.textContent=data.joke||data.setup;
};
const joke=document.getElementById("joke");
const btnJk=document.querySelector(".btn-jk");
btnJk.addEventListener("click",jokeApi_1);
jokeApi_1();

const tableApi=async()=>{
const res=await fetch("https://jsonplaceholder.typicode.com/posts/1/comments");
const data=await res.json();
console.log(data);
data.forEach((element)=>{
const tr=document.createElement("tr");
tr.innerHTML=`
<td>${element.id}</td>
<td>${element.name}</td>
<td>${element.email}</td>
<td>${element.body}</td>`;
tableBody.appendChild(tr);
});
};
const tableBody=document.querySelector(".t-body");

tableApi();*/
const store = document.querySelector(".store");

const productApi = async () => {
    const res = await fetch("https://fakestoreapi.com/products");
    const data = await res.json();
    console.log(data);
    data.forEach((product) => {
        const div = document.createElement("div");
        div.innerHTML = `
            <img src="${product.image}" width="${100}" height="${100}">
            <p>${product.title}</p>
            <p>Price: $${product.price}</p>
            display:"${flex}";
          
        `;
        store.appendChild(div);
    });
};

productApi();

