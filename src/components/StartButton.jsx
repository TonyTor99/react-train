import '../css/StartButton.css'

function StartButton (props) {
    return (
        <button className="btn-start" onClick={props.onClick}>
            {props.label}
        </button>
    )
}

export default StartButton;