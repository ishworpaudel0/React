import Pizza from "./pizza";

const App = () => {
  return (
    <div className="container">
      <header className="header">
        <h1>Pizza Shop</h1>
      </header>

      <div className="pizza-list">
        <Pizza 
          name="Margherita" 
          ingredients="Tomato and mozarella" 
        />
        <Pizza 
          name="Pizza Pepperoni" 
          ingredients="Tomato, mozarella, and pepperoni" 
        />
        <Pizza 
          name="Pizza Spinaci" 
          ingredients="Tomato, mozarella, spinach, and ricotta cheese" 
        />
      </div>
    </div>
  );
};