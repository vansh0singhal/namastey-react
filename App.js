/***
 * <div id="parent">
 *      <div>
 *         <h1>i am h1</h1>
 *
 *      </div>
 * </div>
 * 
 * reactElement(Object)=>html(browser understand)
 * 
 */

const parent=React.createElement(
    "div",
    {id:"parent"},
    React.createElement(
        "div",
        {id:"child"},
        [React.createElement("h1",{},"Hello i am h1 from react"),React.createElement("h1",{},"I am an h2 tag")]
        )
    )

const heading=React.createElement("h1",{id:"h1id"},"Hello from the react!");

const root=ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);
