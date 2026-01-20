import "../css/InputPlace.css";

function InputPlace(props) {
  const count = props.count ?? 0;

  return (
    <div className="input-wrap">
      <input
        className="input-field"
        type="text"
        placeholder="Введите имя"
        value={props.name}
        onChange={props.onChange}
      />
      <p className="input-count">Символов: {count}</p>
    </div>
  );
}

export default InputPlace;
