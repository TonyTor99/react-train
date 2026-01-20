import { useState } from "react";
import "../css/App.css";
import Header from "./Header";
import StartButton from "./StartButton";
import StatusCard from "./StatusCard";
import InputPlace from "./InputPlase";

function App() {
  const [start, setStart] = useState(false);
  const [name, setName] = useState('')

  function onnOff() {
    setStart(prev => {setName("");return !prev});
  }

  function changeInput(e) {
    setName(e.target.value.trimStart())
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
        {start && <InputPlace name={name} count={name.length} onChange={changeInput}/>}
        {start && <StatusCard name={name}/>}
      </div>
    </>
  );
}

export default App;
