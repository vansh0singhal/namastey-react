import React from "react";
import ReactDOM from "react-dom/client";

//const heading = React.createElement("h1",{id:"heading"},"Hello I am Vansh Singhal");

// react element
const Title=()=>(
    <h1 id="heading" className="h1class">
        Hello i am title component
    </h1>
);

// this is called component composition(compoment inside compoment)
const ReactfunctionalComponent=() => (
    <div id="div-container">
       <Title/>
        <h1 id="h1-id">another way to make functional compoment</h1>
    </div>
);


const root=ReactDOM.createRoot(document.getElementById("root"));

root.render(<ReactfunctionalComponent/>);