import "../css/StatusCard.css";

function StatusCard(props) {
  const cleanName = props.name.trim();
  const isShort = cleanName.length > 0 && cleanName.length < 3;

  return (
    <div className="under-btn">
      <h3 className="under-h">{cleanName ? "Поехали, " + cleanName + "!" : "Поехали, Имя!"}</h3>
      {isShort && <p className="under-p">Имя слишком короткое</p>}
      <p className="under-p">Состояние управляется через useState</p>    
    </div>
  );
}

export default StatusCard;
