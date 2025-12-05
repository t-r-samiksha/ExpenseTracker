import '../styles/homecard.css'

function Homecard(props){
    return(
        <>
        <div className="homecardcomponent">
            <p className="top">{props.title}</p>
            <div className="hpart">
                <p className="innercomp">{props.label}</p>
                <p className="hmoney">{props.money}</p>
            </div>
        </div>
        </>
    )
}
export default Homecard