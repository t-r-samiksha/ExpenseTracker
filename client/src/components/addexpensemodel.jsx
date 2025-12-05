import React, { useState } from 'react';
import '../styles/modal.css';
import { parseReceiptText } from '/src/utils/parse.js';
import pic from '../assets/expensepic.png'
import Tesseract from 'tesseract.js';

function AddExpenseModal({ onClose , onAddexpense}) {

    const [oname,setoname] = useState('');
    const [odate,setodate] = useState(new Date().toISOString().slice(0,10));
    const [ocat,setocat] = useState('Others');
    const [oacc,setoacc] = useState('Salary');
    const [oamt,setoamt] = useState('');
    const [loading, setLoading] = useState(false);
    const [text, setText] = useState('');

    const accountTypes = [
      "Cash",
      "Bank Account",
      "Credit Card",
      "Digital Wallet",
      "Savings Account",
      "Loan Account",
      "Salary"
    ];

    const handleUpload = async (e) => {
          const file = e.target.files[0];
          if (!file) return;

          setText('');
          setLoading(true);

          let parsedText = await useOCRSpace(file);

          if (!parsedText) {
            parsedText = await useTesseract(file); // 👈 fallback happens here
          }

          if (parsedText) {
            console.log(parsedText.date)
            setoname(parsedText.storeName || oname);
            setodate(parsedText.date || odate);
            setocat(parsedText.category || ocat);
            setoamt(parsedText.total || oamt);
          }

          setText(parsedText ? JSON.stringify(parsedText, null, 2) : '❌ Failed to extract text');
          setLoading(false);
        };


      const useOCRSpace = async (imageFile) => {
        const formData = new FormData();
        formData.append('file', imageFile);
        formData.append('apikey', 'K82070016288957');

        try {
          const res = await fetch('https://api.ocr.space/parse/image', {
            method: 'POST',
            body: formData,
          });

          const data = await res.json();
          return parseReceiptText(data?.ParsedResults?.[0]?.ParsedText) || null;
        } catch (err) {
          console.error("OCR.Space Error:", err);
          return null;
        }
      };

      const useTesseract = async (imageFile) => {
        try {
          const { data: { text } } = await Tesseract.recognize(imageFile, 'eng');
          return parseReceiptText(text);
        } catch (err) {
          console.error("Tesseract Error:", err);
          return null;
        }
      };


    const c = [
    "Cafes",
    "Coffee",
    "Food",
    "Flowers",
    "Groceries",
    "Transport",
    "Books",
    "Utilities",
    "Entertainment",
    "Shopping",
    "Rent",
    "Salary",
    "Travel",
    "Others"
];

    function handleonclickexp(){
        if(!oname || !odate || !ocat || !oacc || !oamt){
            alert("Please fill out Order name, Amount, and Account")
            return
        }
        onAddexpense({ oname, odate, ocat, oacc, oamt })
    }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>×</button>
        <div className="landr">
            <div className="l">
                <img src={pic} alt="" height={200} />
            </div>
        <div className="r">
            <h2>New expense</h2>
            <p className='wexp'>What did u spend of today?</p>
            <input type="Date" value={odate} onChange={(e)=>setodate(e.target.value)}/>
            <input type="text" placeholder='Order name' value={oname} onChange={(e)=>setoname(e.target.value)}/>
            <select value={ocat} onChange={(e) => setocat(e.target.value)}>
                <option disabled>Cateory</option>
                {c.map((d,i)=><option key={i}>{d}</option>)}
            </select>
            {/* <input type="text" placeholder='Account' value={oacc} onChange={(e)=>setoacc(e.target.value)}/> */}
            <select value={oacc} onChange={(e)=>setoacc(e.target.value)}>
              <option disabled>Account</option>
              {
                accountTypes.map((a)=><option>{a}</option>)
              }
            </select>
            <input type="number" placeholder='Amount' value={oamt} onChange={(e)=>setoamt(e.target.value)}/>
            <button onClick={handleonclickexp}>Add expense</button>
            <p className='or'>Or</p>
            <input
              type="file"
              id="upload-btn"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handleUpload}
            />

            <label htmlFor="upload-btn" className="upload-label">
              {loading ? 'Processing...' : 'Upload photo'}
            </label>

        </div>
      </div>
      </div>
    </div>
  );
}

export default AddExpenseModal;
