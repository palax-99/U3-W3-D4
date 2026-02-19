import "./App.css";
import { useSelector, useDispatch } from "react-redux";

function App() {
  const count = useSelector((state) => state.main.count);

  return (
    <>
      <p>Il valore dello stato di Redux è {count}</p>;
    </>
  );
}

export default App;
