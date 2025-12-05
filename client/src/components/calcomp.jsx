import '../styles/calcomp.css'

function Calcomp(props){
    return(
        <>
        <div className="calcompcontainer">
            <div className="sideline"></div>
            <div className="then">
                <p className="calcomptitle">{props.title}</p>
                <p className="calcompdata">$ {props.data}</p>
            </div>
            
            
        </div>
        </>
    )
}
export default Calcomp