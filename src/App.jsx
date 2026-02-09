
// export const App = () => {
//     return (

//     <div>
    
//       <div>
//       <img src="mirzapur.jpg" alt="mirzapur.jpg" width="40%" height="40%" />
//     </div>


//     <h2>Name: Mirzapur</h2>
//     <h3>Rating: 9.7</h3>
//     <p>About this movie:-  Lorem, ipsum dolor sit amet consectetur adipisicing elit. Et, amet. Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque, voluptatem quibusdam amet voluptates iste incidunt asperiores odio illo corporis ipsam. Nisi soluta nemo debitis veritatis provident quo numquam cumque eaque sapiente a. Recusandae tenetur vero eligendi esse expedita placeat ipsam, dicta sit explicabo mollitia excepturi sed quisquam corporis optio omnis.</p>


//     </div>


//     )
// };









// export const App = () => {
//   return (
//     <div>
//       <Netflixseries />
//       <Netflixseries />
//       <Netflixseries />
//       <Netflixseries />
//       <Netflixseries />
//     </div>
//   );
// }
  
  
// const Netflixseries = () =>{
//   return (
  

//   <div>
    
//     <div>
//       <img src="mirzapur.jpg" alt="mirzapur.jpg" width="40%" height="40%" />
//     </div>


//     <h2>Name: Mirzapur</h2>
//     <h3>Rating: 9.7</h3>
//     <p>About this movie:-  Lorem, ipsum dolor sit amet consectetur adipisicing elit. Et, amet. Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque, voluptatem quibusdam amet voluptates iste incidunt asperiores odio illo corporis ipsam. Nisi soluta nemo debitis veritatis provident quo numquam cumque eaque sapiente a. Recusandae tenetur vero eligendi esse expedita placeat ipsam, dicta sit explicabo mollitia excepturi sed quisquam corporis optio omnis.</p>


//     </div>


//     )
// };























// export const App = () => {
//     return (
//         <div>
//           <Netflixseries />
//           <Netflixseries />
//           <Netflixseries />
//           <Netflixseries />
//           <Netflixseries />
//     </div>
//   );
// }

// const Netflixseries = () =>{
//     const name = "Mirzapur"
//     const rating = "9.6"
//     const about = "About this movie:-  Lorem, ipsum dolor sit amet consectetur adipisicing elit. Et, amet. Lorem ipsum dolor sit amet consectetur adipisicing elit."
//     const returnGenre = () => {
//       const genre = "RomCom";
//       return genre;
//       };
    
    
//       const handleWatch = () => {
//           const age = prompt("Enter your age:"); // Prompt user for age
//           if (age >= 18) {
//               alert("Enjoy the show! 🎬");
//             } else {
//                 alert("Sorry, you must be 18 or older to watch this.");
//               }
          
//             };
          
          
//           return (
//               <div>
    
//                 <div>
//       <img src="mirzapur.jpg" alt="mirzapur.jpg" width="20%" height="20%" />
//     </div>

//     <h2>Name: {name} </h2>
//     <h3>Rating: {rating} </h3>
//     <p>About: {about} </p>
//     <p>Genre:  {returnGenre()} </p>
//    <button onClick={handleWatch}>Watch Now</button>
      



//   </div>
//     )
// };








// // import EventHandling from "./components/EventHandling";
// import "./components/Netflix.css";
// import "./components/Netflix.module.css";
// // import "./components/Ev.css";
// // import { Todo } from "./projects/Todo/Todo";
// // import { Keys } from "./Keys";


// export const App = () => {
//   return (
//    <section className="container">
//    <h1 className="card-heading">List of Best Netflix Series</h1>
//    <NetflixSeries />
//    </section>
   
//     <section>{<Keys />}</section>

// );
// };







import NetflixSeries from "./components/NetflixSeries";
import "./components/Netflix.css";


export const App = () => {
  return (
    <section className="container">
      <h1 className="card-heading">List of Best Netflix Series</h1>
      <NetflixSeries />
    </section>
  );
};
