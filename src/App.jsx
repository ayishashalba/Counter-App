import { Provider } from "react-redux";
import store from "./counter/store";
import Counter from "./counter/Counter";
import "./App.css";

function App() {
  return (
    <Provider store={store}>
      <div className="counter-container">
        <h2 className="counter-title">Counter App</h2>
        <Counter />
      </div>
    </Provider>
  );
}

export default App;