// import React from "react";
// const Student=()=>{
//   return (
//     <h1 align="center">Ashsih Reddy</h1>
//   );
// };
// export default Student;
// import React from "react";
// const Student=(props)=>{
//     console.log(props);
//   return (<div>
//     <h1 align="center">{props.name}</h1>
//     <p align="center">{props.course}</p>
//     </div>
//   );
// };
// export default Student;
// import React from "react";
// const Student=({name,course})=>{
//   return (<div>
//     <h1 align="center">{name}</h1>
//     <p align="center">{course}</p>
//     </div>
//   );
// };
// export default Student;
// const Student=({StudentData})=>{
//   if(StudentData.yearOfJoining===2019&&StudentData.yearOfPassout===2021){
//     return<h1>{StudentData.name} was passed with in time period.</h1>;
//   }else{
//     return<h1>{StudentData.name} was not passed with in time period</h1>;
//   }
// };
// export default Student;
// const Student=({StudentData})=>{
//   return(
//     <div>
//       {StudentData.yearOfJoining===2019&&
//       StudentData.yearOfPassout===2021?(
//         <h1>{StudentData.name} was passed with in the time period</h1>):
//         (
//           <h1>{StudentData.name} was not passed with in the time period</h1>
//       )}
//     </div>
//   )
// }
// export default Student;
