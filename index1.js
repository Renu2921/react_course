import React from "react";
import ReactDOM from "react-dom/client";

// const heading= React.createElement("h1", {id:"heading"}, "Hi, i am a heading");
// const root= ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);
// console.log(heading);

// ********************** JSX
// const jsxHeading=<h1 id="heading">Namaste react fron JSX🚀</h1>
const jsxHeading=(
<h1 id="heading">
    Namaste react fron JSX🚀</h1>
)
const root= ReactDOM.createRoot(document.getElementById("root"));
console.log(jsxHeading);
root.render(jsxHeading);

// React Component
// const HeadingComponent=()=>{
// return <h1 className="heading">Namaste React🚀</h1>;
// };
const Title=()=>(
    <h1>Hii, i am a title</h1>
)
const reactElement=<h1>i am a react element</h1>
const elem=(
    <h1>hiii
         {reactElement}
    </h1>
)

const num=100;
const HeadingComponent2=()=>( 
    <div id="container">
        {num}
        <h2>{num}</h2>
        <Title/>
        {2+2}
        {Title()}
    <h1 className="heading">Namaste React from functional Component 🚀</h1>
    {console.log("askajdkjs")}
    {reactElement}
    </div>
)
root.render(<HeadingComponent2/>)