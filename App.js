const parent = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", { id: "heading" }, "I am a h1 tag"),
    React.createElement("h2", { id: "heading2" }, "I am a h2 tag"),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", { id: "heading" }, "I am a h1 tag"),
    React.createElement("h2", { id: "heading2" }, "I am a h2 tag"),
  ]),
]);

const heading = React.createElement("h1", { id: "heading" }, "Namaste React");

console.log(parent); //object

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent); //take the object , convert to heading tag and put into the DOM
