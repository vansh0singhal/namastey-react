import React from "react";
import ReactDOM from "react-dom/client";


//const heading = React.createElement("h1",{id:"heading"},"Hello I am Vansh Singhal");

// react element
const jsxHeaing=(<h1 id="heading" className="h1class">
    Hello i am vansh using jsx
    </h1>);

console.log(jsxHeaing);

const root=ReactDOM.createRoot(document.getElementById("root"));

root.render(jsxHeaing);