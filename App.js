{
  /*
     <div id="parent">
    <div id="child1">
        <h1>I am h1 tag</h1>
         <h1>I am h2 tag</h1>
    </div>
    <div id="child2">
        <h1>I am h1 tag</h1>
         <h1>I am h2 tag</h1>
    </div>
    </div>
 */
}

// const heading = React.createElement(
//   "h1",
//   { id: "heading", xyz: "abc" },
//   "Hello World from React"
// );

const parent = React.createElement("parent", { id: "parent" }, [
  React.createElement("child1", { id: "child" }, [
    React.createElement("h1", {}, "I am h1 tag"),
    React.createElement("h2", {}, "I am h2 tag"),
  ]),
  React.createElement("child2", { id: "child" }, [
    React.createElement("h1", {}, "I am h1 tag"),
    React.createElement("h2", {}, "I am h2 tag"),
  ]),
]);
console.log(parent);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);
