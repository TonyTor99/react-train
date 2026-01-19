import { useState } from "react";
import "../css/App.css";
import Header from "./Header";
import StartButton from "./StartButton";
import StatusCard from "./StatusCard";

function App() {
  const [start, setStart] = useState(false);

  function onnOff() {
    setStart((prev) => !prev);
  }

  const label = start ? "Сбросить" : "Начать";

  return (
    <>
      <Header />
      <div className="container">
        <h2 className="sec-h">Vite + React</h2>
        <div className="btn-cont">
          <StartButton label={label} onClick={onnOff} />
        </div>
        {start && <StatusCard/>}
      </div>
    </>
  );
}

export default App;
