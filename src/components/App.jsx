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
  const [search, setSearch] = useState("");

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

  function deleteName(index) {
    setNames((prev) => prev.filter((_, i) => i !== index));
  }

  const label = start ? "Сбросить" : "Начать";
  const isAddDisabled = name.trim().length < 3;
  const normalizedSearch = search.trim().toLowerCase();
  const visibleNames = names
    .map((item, index) => ({ item, index }))
    .filter(({ item }) =>
      item.toLowerCase().startsWith(normalizedSearch)
    );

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
          <>
            <input
              className="search-input"
              type="text"
              placeholder="Поиск имени"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <ul className="name-list">
              {visibleNames.map(({ item, index }) => (
                <li className="name-item" key={index}>
                  <span>{item}</span>
                  <button
                    className="delete-btn"
                    onClick={() => deleteName(index)}
                  >
                    x
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
        {start && <StatusCard name={name} />}
      </div>
    </>
  );
}

export default App;
