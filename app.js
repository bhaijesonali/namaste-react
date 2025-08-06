import React from "react";
import ReactDOM from "react-dom/client";

//lecture 1
// {
//   <div id="parent">
//     <div id="child">
//       <h1>"I am a h1 tag inside child div"</h1>
//       <h2>"I am a h2 tag inside child div"</h2>
//     </div>
//     <div id="child2">
//       <h1>"I am a h1 tag inside child div"</h1>
//       <h2>"I am a h2 tag inside child div"</h2>
//     </div>
//   </div>;
// }

// const heading = React.createElement(
//   "h1",
//   { id: "heading" },
//   "Hello World from React"
// );
// console.log(heading); //object

// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);

//lecture 2
// const parent = React.createElement("div", { id: "parent" }, [
//   React.createElement("div", { id: "child", key: "child1" }, [
//     React.createElement(
//       "h1",
//       { key: "h1-child1" },
//       "I am a h1 tag inside child div"
//     ),
//     React.createElement(
//       "h2",
//       { key: "h2-child1" },
//       "I am a h2 tag inside child div"
//     ),
//   ]),
//   React.createElement("div", { id: "child2", key: "child2" }, [
//     React.createElement(
//       "h1",
//       { key: "h1-child2" },
//       "I am a h1 tag inside child div"
//     ),
//     React.createElement(
//       "h2",
//       { key: "h2-child2" },
//       "I am a h2 tag inside child div"
//     ),
//   ]),
// ]);

// console.log(parent);
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(parent);

// lecture 3
// JSX => Bable Transpiled to React.createElement => React.JS Object = will be converted to HTMLElement on render(render)
//normal jsx react code create component
// const jsxHeading = (
//   <h1 id="heading" className="head">
//     Namaste React Using JSX
//   </h1>
// );

// console.log(jsxHeading);
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(jsxHeading

//functional component
// const HeadingComponent = () => {
//   return (
//     <div className="container">
//       <h1>Namaste React from Functional Component</h1>
//     </div>
//   );
// };

//using arrow function
// const HeadingComponent = () => (
//   <h1 className="heading">Namaste React from Functional Component</h1>
// );

//or
// const HeadingComponent = () =>  <h1 className="heading">Namaste React from React Component</h1>

// Component using function declaration (example of component composition)
const Title = function () {
  return <h1 className="heading">Namaste React using JSX🚀</h1>;
};

const HeadingComponent = () => {
  return (
    <div className="container">
      <Title />
      <h1>Namaste React from Functional Component</h1>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<HeadingComponent />);
