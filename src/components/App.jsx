import { useState } from "react";
import "../css/App.css";
import Header from "./Header";
import StartButton from "./StartButton";
import StatusCard from "./StatusCard";
import InputPlace from "./InputPlase";

function App() {
  const [start, setStart] = useState(false);
  const [name, setName] = useState("");
  const [names, setNames] = useState([]);

  function onnOff() {
    setStart((prev) => {
      setName("");
      return !prev;
    });
  }

  function changeInput(e) {
    setName(e.target.value.trimStart());
  }

  function addName(newName) {
    const trimmed = newName.trim();
    if (!trimmed || newName.length < 3) return;
    setNames((prev) => [trimmed, ...prev]);
    setName("");
  }

  const label = start ? "Сбросить" : "Начать";
  const isAddDisabled = name.trim().length < 3;

  return (
    <>
      <Header />
      <div className="container">
        <h2 className="sec-h">Vite + React</h2>
        <div className="btn-cont">
          <StartButton label={label} onClick={onnOff} />
        </div>
        {start && (
          <InputPlace name={name} count={name.length} onChange={changeInput} />
        )}
        {start && (
          <button
            className="add-btn"
            onClick={() => addName(name)}
            disabled={isAddDisabled}
          >
            Добавить имя
          </button>
        )}
        {start && (
          <ul className="name-list">
            {names.map((item, index) => (
              <li className="name-item" key={index}>
                {item}
              </li>
            ))}
          </ul>
        )}
        {start && <StatusCard name={name} />}
      </div>
    </>
  );
}

export default App;
