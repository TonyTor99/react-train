import "../css/App.css";
import Header from "./Header";
import StartButton from "./StartButton";

function App() {
  return (
    <>
      <Header />
      <div className="container">
        <h2 className="sec-h">Vite + React</h2>
        <div className="btn-cont">
          <StartButton />
        </div>
      </div>
    </>
  );
}

export default App;
