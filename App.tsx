import { createRoot } from "react-dom/client";
import Momo from "./Momo.tsx";

const App = () => {
    return (
        <div>
            <Momo meat="Pork" description="Tasty and Juicy Pork Momo" />
            <Momo meat="Chicken" description="Spicy and Crunchy Chicken Momo" />
            <Momo meat="Veggie" description="Healthy and Flavorful Veggie Momo" />
        </div>
    );
}

const container = document.getElementById("root") as HTMLElement;
const root = createRoot(container);
root.render(<App />);