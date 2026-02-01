const Momo = (props) => {
    return React.createElement(
        "div",
        {className: "momo-bg"},
        [
            React.createElement("h1", {}, "Delicious " + props.meat + " Momo!"),
            React.createElement("p", {}, props.description)
        ]
    )
}

const App = () => {
    return React.createElement(
        "div", 
        {}, 
        [
            React.createElement(Momo, {meat: "Pork", description: "Tasty and Juicy Pork Momo"}),
            React.createElement(Momo, {meat: "Chicken", description: "Spicy and Crunchy Chicken Momo"}),
            React.createElement(Momo, {meat: "Veggie", description: "Healthy and Flavorful Veggie Momo"}),
        ]
    );
}

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);
root.render(React.createElement(App));