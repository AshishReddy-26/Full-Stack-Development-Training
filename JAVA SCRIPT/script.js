// var name="ashish";
// console.log(name);
// var name="ashish";
// console.log(name);
// var name="ashish";
// console.log(name);
// name="reddy";
// console.log(name);
// let country="india";
// console.log(country);
// country="america";
// console.log(country,typeof country);
// const age=25;
// console.log(age);
// let a=10;
// console.log(a,typeof a);
// let b=20;
// console.log(b,typeof b);
// // b=90.5;
// console.log(b,typeof b);
// console.log(typeof true);
// console.log(typeof false);
// // let job is an alternate for undefined
// let job=undefined;
// console.log(typeof job);
// const n=null;
// console.log(typeof n);
// // arithmetic operator
// console.log(a+b);
// console.log(a-b);
// console.log(a*b);
// console.log(a/b);
// console.log(a%b);
// console.log(a**b);
// // comparison operator
// console.log(a<b);
// console.log(a>b);
// console.log(10>=10);
// console.log(10<=10);
// const x=Number(prompt("enter x value: "));
// console.log(x,typeof x);
// const y=+prompt("enter y value: ");
// console.log(y,typeof y);
// assignment operator
/*console.log(10==10);
console.log(10=="10");
console.log(10===10);
console.log(10==="10");
console.log(+"10"===10);
console.log(true==="true");
console.log(false=="false");
console.log(true==1);
console.log(true===1);
console.log("25"==2+"5");
console.log("25"==2+5);
console.log(25+"25");
console.log(25-"25");
console.log(true=="true");
console.log(25*"25");
let x=+prompt("Enter x value: ");
console.log("current X value:",x);
x++;
console.log("current X value:",x);
x--;
console.log("current X value:",x);
x+=2;
console.log("current X value:",x);
x-=2;
console.log("current X value:",x);*/
/*console.log(true&&true);
console.log(true&&false);
console.log(1&&0);
console.log(0&&"");
console.log(1||0);
console.log(0||"");*/
/*console.log(10&&10);
console.log(10&&0);
console.log(0&&true);
console.log(false&&true);
console.log("20"&&"india");
console.log(""||20);
console.log("a"||0);
console.log(true||false);
console.log(false||0);
console.log(20&&"10"=="10");*/
// console.log(10!="10");
// console.log(10!=="10");
//Statements
//1.if
/*const n=+prompt("enter a number: ");
if(n>0){
    console.log('n is greater than zero');
}
else{
    console.log("n is equal to zero or less than zero");
}*/
/*let age=+prompt("enter your age: ");
if(age>=18){
    console.log("you are eligible to vote");
}
else{
    console.log("you are not eligible to vote");
}*/
// let n=+prompt("enter a number:");
// if(n===0){
//     console.log("n is not an even or odd number");
// }
// else if(n%2==0){
//     console.log("even number");
// }
// else{
//     console.log("odd number")
// }
/*const n=+prompt("enter a number:");
if(n>0){
    console.log("n  positive  number");
}
else{
    console.log("n is a negative number");
}*/
//the ternary operator is a simplified conditional operator like if/else
//syntax:condition?<expression if true>:
//<expression if false></expression>
// const result=n>0?("positive number"):("negative number");
// console.log(result);
/*let num=+prompt("enter a number:");
const result=num%2===0?("Even number"):("odd number");
console.log(result);*/
/* loops
loops in JavaScript are control flow statements used to repeatedly execute a block of code as long as a specified condition remains true.
type of loops:
1.for loop
2.while loop
3.do while loop
4.forin loop
5.forof loop
6.foreach loop*/
// for(let i=0;i<=5;i++){
//     console.log(i);
// }
// for(let i=1;i<=10;i++){
// if(i%2===0){
//     console.log("even number:",i);
// }
// }
/*for(let i=1;i<=10;i++){
    const odd=i%2!==0?i:"";
    console.log(odd);
}
 let sum=0;
 for(let i=1;i<=10;i++){
     sum=sum+i;//sum+=i;
 }
 console.log("sum of 10 numbers:",sum);
let eve=0;
for(let i=1;i<=10;i++){
    if(i%2==0){
    eve=eve+i;//eve+=i;
    }
}
console.log("sum of even numbers:",eve);*/
/*let i=1;
while(i<=20){
    if(i%2==0){
        console.log(i);
    }
    i++;
}
let j=1;
let sum=0;
while(j<=20){
    if(j%2==0){
        sum=sum+j;
    }
    j++;
}
console.log("sum of even numbers:",sum);
let k=10;
while(k<=20){
    if(k%2==0){
        console.log(k);
    }
    k++;
}
let c=10;
let even=0;
while(c<=20){
    if(c%2==0){
        even+=c;
    }
    c++;
}
console.log("sum of even numbers from 10-20:",even);*/
/*let n=+prompt("enter a number: ");
let sum=0;
let i=0;
while(i<=n){
    sum=sum+i;
    i++;
}
console.log("sum of n numbers:",sum);*/
/*let i=0;
while(i<=10){
    if(i==3){
        console.log("breaking");
        break;
    }
    console.log(i);
    i++;
}
let j=0;
while(j<=10){
    if(j==3){
        console.log("skips the current iteration");
        j++;
        continue;
    }
    console.log(j);
    j++;
}*/
/*let j=0;
do{
    console.log("do while loop:",j);
    j++;
}while(j<=10);*/
// for(i=10;i>=0;i--){
//     console.log(i);
// }
/*function message(){
    console.log("welcome to js");
}
message();
function greeting(name){
    console.log("hi",name);
}
greeting("ashish");
function addition(a,b=2){
    const sum=a+b;
    return sum;
}
const result=addition(10,20);
console.log(result);
const reult_2=addition(10);
console.log(reult_2);
const sub=function(a,b){
    return a-b;
}
const s=sub(10,5);
console.log(s);
const mess=()=>console.log("hello");
mess();
const square=(n)=>{
    return n*n;
};
const res=square(5);
console.log(res);*/
/*(function(){
    console.log("this is IIFE function");
})
();
(function(name){
    console.log("welcome",name);
})
("Ashish");
(function(a,b){
    console.log("sum:",a+b);
})
(10,20);
const greeting=function(name,callbackFn){
    console.log("hello",name);
    callbackFn();
}
const message=()=>console.log("callBack Function is Achieved");
greeting("ashish",message);
const Calculator=(c,d,callback)=>{
    return callback(c,d);
}
const add=(c,d)=>c+d;
const result=Calculator(10,45,add);
console.log(result);*/
/*const a=[10,20,30,40];
console.log(a[0]);
console.log(a[a.length-1]);
console.log(a[2]);
a[1]="ashish";
console.log(a);
a[a.length-1]=true;
console.log(a);
const languages=new Array();
console.log(languages);
 languages[0]="html";
 languages.push("python");
 languages.unshift("CSS");
 console.log(languages);
 languages.pop();
 languages.shift();
 console.log(languages);
 const array=[10,20,30,40,50];
 const newArray=array.slice(1,array.length);
console.log(newArray);
console.log(array.slice(2,4));
console.log(array.slice(3,4));
console.log(array.slice(1));
array.splice(1,2,"ashish","reddy");
console.log(array);
array.splice(2,1,undefined);
console.log(array);
languages.push("css");
languages.push("js");
languages.push("css");
languages.push("python");
console.log(languages);*/
/*const array=[10,20,30,20,10];
console.log(array);
console.log(array[array.length-1]);
array[3]=30;
console.log(array);
const newArray=new Array();
console.log(newArray.length);
newArray.push(1);
newArray.unshift("ashish");
console.log(newArray.pop());
console.log(newArray.shift());
let languages=["python","javascript","java","javascript","c"];
console.log(languages.indexOf("javascript"));
console.log(languages.lastIndexOf("javascript"));
languages.push("ejs");
if(languages.includes("ejs")){
    console.log("index position:",languages.indexOf("ejs"));
}
else{
    console.log("ejs is not present");
}
console.log(languages.indexOf("css"));
console.log(languages.includes("c++"));
languages=languages.concat(["go","c++"]);
console.log(languages);
console.log(languages.join());
console.log(languages.sort().reverse());*/
// const array=[10,20,30,40];
//1st
// for(let i=0;i<array.length;i++){
//     console.log(`${array[i]} present at index position ${i}`);
// }

// console.log("for in loop");
// for(const i in array){
//     document.writeln(`${array[i]} present at index position ${i} <br>`);
// }
// for(const i of array){
//     document.writeln(i,"<br>")
// }
/*const num=[10,20,30,40];
num.forEach((element,index,num)=>{
    console.log(element*2);
    document.writeln(`${element} at index position ${index} <br>`);
});
const newNew=num.map((element)=>element*element);
console.log(newNew);
// without using map function
const empArray=[];
num.forEach((element)=>{
    empArray.push(element*element);
});
console.log(empArray);

const filterArr=num.filter((element)=>element>30);
console.log(filterArr);

const result=num.reduce((acc,curr,i,num)=>acc+curr);
console.log(result);*/
/*const student={
    firstName:"Ashish",lastName:"luffy",dob:2000,address:{
        town:"wind mill village",
        city:"east blue",
    },friends:["zoro","red hair","tony"],
    greetings:function(){
        console.log("welcome to object methods");
    },
    calAge(){
        return 2025-this.dob;
    }
};
console.log(student.firstName);
console.log(student["lastName"]);
console.log(student.address.city);
console.log(student.friends[student.friends.length-1]);
console.log(student.friends[1]);
student.dob=1990;
console.log(student);
student["job"]="captain";
console.log(student);
delete student.job;
console.log(student);
student.greetings();
console.log(student.calAge());*/
/*const a={};
console.log(typeof a);
const element=new Set();
console.log(typeof element);
element.add(10);
element.add(20);
element.add(30);
element.add(10);
element.add(20);
console.log(element);
element.delete(20);
console.log(element);
console.log(element.has(10));
console.log(element.has(20));
console.log(element.size);
element.clear();
console.log(element);*/
/*document.title="DOM operations";
document.body.style.backgroundColor="aqua";
const main=document.getElementById("main");
console.log(main);
main.style.backgroundColor="Orange";
main.style.textAlign="center";
main.style.color="green";
const lang=document.getElementsByClassName("lang");
console.log(lang);
lang[lang.length-1].style.backgroundColor="green";
for(const i of lang){
    i.style.backgroundColor="green";
}
Array.from(lang).forEach((ele)=>{
    ele.style.textTransform="uppercase";
})
const h4Element=document.getElementsByTagName("h4");
console.log(h4Element);
h4Element[1].style.backgroundColor="green";
for(const i of h4Element){
    i.style.backgroundColor="pink";
}*/
/*const ulElement=document.getElementsByTagName("ul");
console.log(ulElement);
for(const i of ulElement){
    i.style.backgroundColor="yellow";
}*/
//General for loop
/*const array=[100,200,300,400];
for(let i=0;i<array.length;i++){
    document.writeln(`${array[i]} present at index ${i} <br>`);
}
//for in loop
for(const i in array){ 
    document.writeln(`${array[i]} present at index ${i} <br>`);
}
//for of loop
for(const i of array){  
    document.writeln(`${i}<br>`);
}
array.forEach((element,index)=>{
    document.writeln(`${element} is present at index ${index} <br>`);
});*/
// const ulElement=document.querySelector("ul");
// console.log(ulElement);
// ulElement.style.listStyle="none";
// const fe=document.getElementById("fe");
// console.log(fe);
// fe.firstElementChild.style.backgroundColor="aqua";
// fe.lastElementChild.style.backgroundColor="yellow";
// const se=document.getElementById("se");
// console.log(se);
// se.lastElementChild.style.backgroundColor="green";
/*const se=document.querySelector("#se");
se.firstElementChild.style.textAlign="center";
const html=document.querySelector(".h");
html.nextElementSibling.style.backgroundColor="red";
const go=document.querySelector(".g");
go.previousElementSibling.style.backgroundColor="green";
const py=document.querySelector(".py");
py.parentElement.style.backgroundColor="aqua";
html.parentElement.style.backgroundColor="green";
const children=se.children;
console.log(children);
for(const ele of children){
    ele.style.fontSize="60px";
}*/
/*const h1=document.getElementById("main");
console.log(h1);
h1.textContent="JAVASCRIPT";
const p=document.querySelector("p");
p.textContent="<i>Hi this is ashish reddy.</i>";
const h2=document.querySelector("h2");
h2.innerHTML="<i>this is h2 tag</i>"
console.log(h1.textContent);
console.log(p.textContent);
console.log(h2.textContent);
const h3=document.querySelector("h3");
h3.innerText="<i>this is h3 tag</i>";
console.log(h3.innerText);*/

/*const h1=document.createElement("h1");
h1.setAttribute("class","main");
console.log(h1);
h1.style.fontSize="50px";
h1.textContent="Welcome to my world";
document.body.append(h1);
const img=document.createElement("img");
img.setAttribute("src","hanuman.jpg");
console.log(img);
document.body.append(img);
const container=document.querySelector(".container");
container.appendChild(img);*/

// const btn=document.getElementById("btn");
// console.log(btn);
// function btnEvent(){
//     document.body.style.backgroundColor="blue";
//     btn.style.backgroundColor="aqua";
//     btn.textContent="💖";
// }
// btn.addEventListener("click",btnEvent);
// btn.addEventListener("dblclick",()=>{
//      btn.textContent="double click";});
// const span=document.querySelector("span");
// console.log(span);
// span.addEventListener("mouseover",(event)=>{
//     event.target.style.backgroundColor="green";
//     span.style.fontSize="60px";
//     span.textContent="interactive";
//     console.log(event);
// });
// span.addEventListener("mouseout",(event)=>{
//     event.target.textContent="interactive and dynamic";
// });
// const key=document.querySelector("#key");
// console.log(key);
// key.addEventListener("keyup",(event)=>{
// event.target.style.backgroundColor="yellow";
// event.target.textContent="keyBoard";
// event.target.textContent=`the key you enter ${event.key}`;
// console.log(event.target);
// });
// key.addEventListener("keydown",(event)=>{
// event.target.style.backgroundColor="aqua";
// event.target.textContent="Board";
// console.log(event.target);
// event.target.textContent=`the key you enter ${event.key}`;
// });
// const input=document.querySelector(".input");
// const inputBtn=document.getElementById("inputbutton");
// inputBtn.addEventListener("click",()=>{
//     console.log(input.value);
// });
// input.addEventListener("input",()=>
//     console.log(input.value));
// const value=document.querySelector(".value");
// const increment=document.getElementById("in");
// const reset=document.getElementById("re");
// const decrement=document.getElementById("de");

// let count=0;
// increment.addEventListener("click",()=>{
//     count++;
//     value.textContent=count;
// });
// reset.addEventListener("click",()=>{
//     count=0;
//     value.textContent=count;
// })
// decrement.addEventListener("click",()=>{
//     count--;
//     value.textContent=count;
// })

/*const js="javascript";
console.log(js[0]);
console.log(js[js.length-1]);
//update values by using index
js[0]="J";
console.log(js);
const n=[10,20];
n[0]="kk";
console.log(n);
console.log(js.length);
console.log(js.indexOf("i"));
console.log(js.lastIndexOf("a"));
console.log(js.includes("java"));
console.log(js.at(-1));
console.log(js.slice(4,7));
console.log(js.split());
const s="     js    ";
console.log(s.trimStart());
console.log(s.trimEnd());
console.log(s.trim());
console.log(typeof js);
const newJs=js.replace("j","J");
console.log(newJs);
console.log(js.replace("javascript","Python"));*/
/*let num=[10,20,30,40];
const a=num[0];
const b=num[1];
const c=num[2];
const d=num[num.length-1];
console.log(a);
console.log(b);
console.log(c);
console.log(d);
const[p,q,r,s]=num;
console.log(p);
console.log(q);
console.log(r);
console.log(s);
const[x, , ,y]=num;
console.log(x);
console.log(y);
const array=["c","python","java"];
for(let i=0;i<3;i++){
    console.log(array[i]);
}
const[k,,l]=array;
console.log(k);
console.log(l);
let a1=20;
let a2=30;
console.log(a1);
console.log(a2);
let temp=a1;
a1=a2;
a2=temp;
console.log(a1);
console.log(a2);
let b1=10;
let b2=20;
[b2,b1]=[b1,b2];
console.log(b1);
console.log(b2);

const lang=["html","css",["java","js"]];
const[ht,,[,j]]=lang;
console.log(ht);
console.log(j);

const branch=["cse","ece",["mec","it","aiml"]];
const[cs,,[,it,ai]]=branch;
console.log(cs);
console.log(it);
console.log(ai);

const student={
    firstName:"ashish reddy",
    lastName:"narra",
    isMarried:false,
    job:false
};
// const {firstName,isMarried}=student;
// console.log(firstName);
// console.log(isMarried);
const {firstName:name,lastName:surName,isMarried:status}=student;
console.log(name);
console.log(surName);
console.log(status);
const fullName=(student)=>{
    console.log(student.firstName+student.lastName);
};
fullName(student);
const check=({isMarried})=>{
    if(isMarried){
        console.log("student is married");
    }
    else{
        console.log("student is not married");
    }
};
check(student);
const fullName1=({firstName,lastName})=>{
    console.log(firstName+lastName);
};
fullName1(student);*/
/*const n1=[10,20];
const n2=["ashish",true];
const newN1=[...n1];
console.log("copy of n1 array:",newN1);
const n=[...n1,...n2,...n1,...n2];
console.log(n);
// using spread for arguments
const display=(m,n)=>{
    console.log(m,n);
};
display(...n);
//using spread for objects
const person={
    firstName:"ashish",
    lastName:"narra",
    study:"b-tech",
    fullName:function(){
        console.log(this.firstName+this.lastName);
    },
    //latest way
    name(){
        return this.firstName+this.lastName;
    }
};
person.fullName();
console.log(person.name());
//copy object
const student={...person};
console.log(student);
const languages=["python","js","java","c++"];
console.log(languages);
const[py,j,...c]=languages;
console.log(py);
console.log(j);
console.log(c);*/

/*console.log("start");
const mesg=(name)=>{
    console.log("hey",name);
}
Message();
console.log("end");
message("kittu");*/

/*console.log("start");
setTimeout(()=>{
    console.log("asynchronous");
},3000);
console.log("end");

setTimeout((name)=>message("ashish"),4000);
const message=(name)=>{
    console.log("hey",name);
}
setInterval(()=>{
    console.log("ashish");
},6000
);*/
/*const h1=document.getElementById("red");
const h2=document.getElementById("blue");
const h3=document.getElementById("green");
const btn=document.querySelector("button");
btn.addEventListener("click",()=>{
setTimeout(()=>{
    h1.style.color="red";
setTimeout(()=>{
    h2.style.color="blue";
setTimeout(()=>{
    h3.style.color="green";
},5000);
},1000);
},3000);
});*/
/*function task1(callback){
    setTimeout(()=>{
        console.log("task-1 completed");
    },2000);
    callback();
}
function task2(callback){
    setTimeout(()=>{
        console.log("task-2 completed");
    },1000);
    callback();

}
function task3(callback){
    setTimeout(()=>{
        console.log("task-3 completed");
    },3000);
    callback();
}
function task4(callback){
    setTimeout(()=>{
        console.log("task-4 completed");
    },4000);
}
task1(()=>{
    task2(()=>{
        task3(()=>{
            task4(()=>{
                console.log("completed");
            });
        });
        });
    });*/
// const promise=new Promise((resolve,reject)=>{
//     reject("something is missing");
// });
// console.log(promise);

/*const promise=new Promise((resolve,reject)=>{
    let a=4;
    if(2==2){
        resolve("success");
    }
    else{
        reject("failed");
    }
});*/
//console.log(promise);
//promise.then((response)=>{console.log(response)});

function task1(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("task-1 is completed");
            resolve();
        },2000);
    });
};
    function task2(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("task-2 is completed");
            resolve();
        },1000);
    });
};
    function task3(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("task-3 is completed");
            resolve();
        },3000);
    });
};
    function task4(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("task-4 is completed");
            resolve();
        },4000);
    });
};
task1()
.then(task2)
.then(task3)
.then(task4)
.then(()=>console.log("completed"));