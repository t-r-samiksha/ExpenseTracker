import '../styles/minicard.css'

function Minicard(props){
    return(
        <>
        <div className="minicardcontainer" style={{backgroundColor: props.bgcolor}}>
            <p className="mlabel">{props.label}</p>
            <p className="mmoney">$ {props.money}</p>
        </div>
        </>
    )
}
export default Minicard