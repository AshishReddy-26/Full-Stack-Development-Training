// const App=()=>{
//   return(
//  <div>
//   <Header/>
//   <Footer/>
//   <Header2/>
//   <Footer2/>
//  </div>);
// };
// const Header=function(){
//   return <h1>PET STORE</h1>;
// };
// const Footer=function(){
//   return (<img src="https://tse3.mm.bing.net/th/id/OIP.j29_2g1vgytC4IQcVX0uLgHaEJ?rs=1&pid=ImgDetMain&o=7&rm=3"/>);
// };
// const Header2=function(){
//   return <h1>RangeRover ShowRoom</h1>;
// };
// const Footer2=function(){
//   return (<img src="https://dynl.mktgcdn.com/p/aFYr6kWkdgLtXP0utqq4gzSxHemBa7sLBW9i-HMoRaA/1660x1080.jpg" width="500px" height="250px"/>);
// };
// export default App;
// import Head from "./Header";
// import {Footer} from "./Header";
// import {Line} from "./Header";
// const App=()=>{
//   return(
//     <div>
//       <Head/>
//       <h1>LandRover ShowRoom</h1>
//       <Car/>
//       <h1>BMW showRoom</h1>
//       <Bike/>
//       <Footer/>
//       <Line/>
//       <Manga/>
//       <Manga/>
//       <Manga/>
//       <Manga/>
//     </div>
//   )
// }
// export default App;
// const Car=()=>{
//   return(
//     <div>
//       <img src="https://dynl.mktgcdn.com/p/aFYr6kWkdgLtXP0utqq4gzSxHemBa7sLBW9i-HMoRaA/1660x1080.jpg" width="500px" height="250px"/>
//     </div>
//   );
// };
// const Bike=()=>{
//   return(
//     <div>
//       <img src="https://wallpapercave.com/wp/wp2499072.jpg" width="500px" height="250px"/>
//         </div>
//   );
// };
// const Manga=()=>{
//   return(
//     <div>
//       <img src="hanuman.jpg"></img>
//       <p>JAI HANUMAN</p>
//       <p>this is a photo of the great god hanuman who has helped lord rama to win war aganist the lord devil ravana and conquered victory aganist the ravana in several days of battle.</p>
//       <p>Tuesday</p>
//          </div>
//   )
// }
const data1={
  name:"Jai Hanuman",
  intro:"this is a photo of the great god hanuman who has helped lord rama to win war aganist the lord devil ravana and conquered victory aganist the ravana in several days of battle.",
  price:"20k",
  image:"hanuman.jpg",
  soldOut:true,
}
const data2={
  name:"BMW",
  intro:"bmw bike is the most powerful bike in the world and it reaches max speed 320 in just 4 sec.",
  price:"1cr",
  image:"https://wallpapercave.com/wp/wp2499072.jpg",
  soldOut:false,
}
import Manga from "./manga";
const App=()=>{
  return(
    <div>
      <Manga data={data1}/>
      <Manga data={data2}/>
    </div>
  );
};
export default App;