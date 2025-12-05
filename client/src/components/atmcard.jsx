import '../styles/atmcard.css'

function Atmcard(props) {
  // const bankGradients = {
  //   "Axis Bank": "linear-gradient(135deg, #5e123b, #8d0e4f, #c91a65)",
  //   "HDFC Bank": "linear-gradient(135deg, #003399, #0055cc, #0073e6)",
  //   "ICICI Bank": "linear-gradient(135deg, #ff6600, #cc3300)",
  //   "State Bank of India": "linear-gradient(135deg, #0033a0, #0055cc)",
  //   "Kotak Mahindra Bank": "linear-gradient(135deg, #e60000, #0d004c)",
  //   "Yes Bank": "linear-gradient(135deg, #0049b7, #38a3e0)",
  //   "IndusInd Bank": "linear-gradient(135deg, #77132e, #aa2a48)",
  //   "Bank of Baroda": "linear-gradient(135deg, #f45b00, #fc7303)",
  //   "Punjab National Bank": "linear-gradient(135deg, #7b1734, #bb3e6e)",
  //   "IDFC FIRST Bank": "linear-gradient(135deg, #a2173b, #cc2a56)",
  //   "Federal Bank": "linear-gradient(135deg, #0a3e91, #fbbc05)",
  //   "Canara Bank": "linear-gradient(135deg, #0070bb, #00b3e3)",
  //   "Default": "linear-gradient(135deg, #3a3a3a, #5a5a5a)"
  // };

  const bankGradients = {
    "Savings": "linear-gradient(135deg, #003399, #0055cc, #0073e6)",
  };

  return (
    <div
      className="atmcardcontainer"
      style={{
        background: bankGradients[props.name] || bankGradients["Default"],
        position: "relative",
        borderRadius: "16px",
        padding: "20px",
        color: "#fff",
        minHeight: "140px"
      }}
    >
        <div className="imgandp">
      <img
        src="https://img.icons8.com/?size=160&id=pNhQUZlq3Bu9&format=png"
        alt="chip"
        height={40}
      />
      <p>{props.name}</p>
      </div>
      <p className='code'>**** **** ****</p>

       <p className='atmmoney'>$ {props.bal}</p>
        <p className='bal'>Total</p>
    </div>
  );
}

export default Atmcard;
