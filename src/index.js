//import React from 'react';

// import React from "react";


// function App(){
//   return (
  //nested component
//     <>
  
//     <MyName/>
//   <h1> Hello World  </h1>
   
//   </>
//   );
// };

// const MyName=()=>{
//   return <h1>priya kolay</h1>;
// };
//how react actually looking into it
// const App=()=>{
//   return React.createElement(
//     "div",{},
//     React.createElement("h1",{},"hello world")
// );
// };
// export default App;

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
