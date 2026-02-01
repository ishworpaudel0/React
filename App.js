const Pizza = (props) => {
  return React.createElement(
    "div",
    { className: "pizza-card" }, 
    [
      React.createElement("h3", {}, props.name),
      React.createElement("p", {}, props.ingredients), 
    ]
  );
};

const App = () => {
  return React.createElement(
    "div",
    { className: "container" },
    [
      React.createElement("header", { className: "header" }, 
        React.createElement("h1", {}, "Pizza Shop")
      ),
      React.createElement("div", { className: "pizza-list" }, [
        React.createElement(Pizza, {
          name: "Margherita",
          ingredients: "Tomato and mozzarella",
        }),
        React.createElement(Pizza, {
          name: "Pizza Pepperoni",
          ingredients: "Tomato, mozzarella, and pepperoni",
        }),
        React.createElement(Pizza, {
          name: "Pizza Spinaci",
          ingredients: "Tomato, mozzarella, spinach, and ricotta cheese",
          
        }),
      ]),
    ]
  );
};

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);
root.render(React.createElement(App));