// import React from "react";
// const App=()=>{
//   const h1=React.createElement(
//     "h1",{style:{color:"aqua"}},"Welcome to React"
//   );
  
//   const p=React.createElement(
//     "p",{style:{color:"green"}},"Welcome to Mrcet"
//   );
//   return <div>
//     {h1}
//     {p}
//   </div>;
// };
// export default App;
// import React from "react";
// import Student from "./Student";
// import Training from "./Training";
// const App=()=>{
//   return (
//     <div>
//       <Student name="Ashish reddy" course="CSE"/>
//       <Student name="karthik"/>
//       <Student name="gopi"/>
//       <Student name="venkat"/>
//       <Training course="FSD"/>
//       <Training course="MenStack"/>
//       <Training course="Java"/>
//       <Training course="Python"/>
//     </div>
//   )
// }
// export default App;
// const data1={
//   image:"game.jpeg",
//   name:"Game Of Thrones",
//   description:"any “Game of Thrones” fans already know that David Benioff and D.B. Weiss infamously scrapped the original pilot. They had to make significant changes due to the poor reception, including one major casting change. An up-and-coming young actor named Tamzin Merchant played Daenerys Targaryen in the original pilot, but Emilia Clarke replaced her. So, why did Clarke take over the star-making role from Merchant? Here’s what we know.",
//   price:"$100",
// }
// const data2={
//   image:"hod.jpeg",
//   name:"House of Dragons",
//   description:"House of the Dragon season 3 is in the midst of filming, which means it's only a matter of time before the Game of Thrones prequel series returns to our screens.",
//   price:"$50",
// }
// const data3={
//   image:"avengers.jpeg",
//   name:"Avengers",
//   description:"Avengers: Endgame is a 2019 American superhero film based on the Marvel Comics superhero team the Avengers. Produced by Marvel Studios and distributed by Walt Disney Studios Motion Pictures, it is the direct sequel to Avengers: Infinity War (2018) and the 22nd film in the Marvel Cinematic Universe (MCU). ",
//   price:"$200",
// }
// import Project from "./Project1";
// const App = () => {
//   return (
//     <div>
//       <h1 align="center">Web Series</h1>
//       <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
//        <div id="hello"> <Project data={data1} /></div>
//         <div id="hello"><Project data={data2} /></div>
//         <div id="hello"><Project data={data3} /></div>
//       </div>
//     </div>
//   );
// };
// export default App;
// import Student from "./Student";
// const StudentData=[{
//   name:"kittu",
//   course:"mca",
//   yearOfJoining:2019,
//   yearOfPassout:2021,
// },
// {
//   name:"rk",
//   course:"btech",
//   yearOfJoining:2016,
//   yearOfPassout:2020},
// ];
// function App(){
//   return<div>
//     {<Student StudentData={StudentData[0]}/>}
//     {<Student StudentData={StudentData.at(-1)}/>}
//     {StudentData.map((student)=>(
//       <Student StudentData={student} key={Student.name}/>
//     ))}
//   </div>;
// };
// export default App;
// import Product from "./Product1";

// const products = [
//   { name: "laptop", price: 255 },
//   { name: "mobile", price: 200 },
//   { name: "earphones", price: 250 },
// ];

// function App() {
//   return (
//     <div>
//       {products.map((product) => (
//         <Product Product3={product} key={product.name} />
//       ))}
//     </div>
//   );
// }

// export default App;
// import Counter from "./Counter";
// function App(){
//   return(<div id="root">
//     {<Counter/>}
//   </div>)
// };
// export default App;
// import React from "react";
// import Parent from "./Parent";
// function App(){
//   return<div>
//     {<Parent name="Ashish"/>}
//   </div>
// }
// export default App;
import React, { createContext } from "react";
import Grand from "./Grand";
import Child1 from "./Child1";
import Parent from "./Parent";

export const nameContext = createContext();

function App() {
  const name = "Ashish";
  return (
    <div>
      <Parent />
      <Child1 />
      {/* providing value phase */}
      <nameContext.Provider value={name}>
        <Grand />
      </nameContext.Provider>
    </div>
  );
}

export default App;
