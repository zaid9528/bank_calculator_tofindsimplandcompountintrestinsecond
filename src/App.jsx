 import { useState } from "react";
import "./App.css";

function App() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [time, setTime] = useState("");
  const [compound, setCompound] = useState(1);
  const [result, setResult] = useState("");

  const calculateSI = () => {
    if (!principal || !rate || !time) {
      alert("Please fill all fields");
      return;
    }

    const si = (principal * rate * time) / 100;
    const total = Number(principal) + si;

    setResult(
      `Simple Interest\nInterest: ₹${si.toFixed(
        2
      )}\nTotal Amount: ₹${total.toFixed(2)}`
    );
  };

  const calculateCI = () => {
    if (!principal || !rate || !time) {
      alert("Please fill all fields");
      return;
    }

    const ci =
      principal *
        Math.pow(1 + rate / (100 * compound), compound * time) -
      principal;

    const total = Number(principal) + ci;

    setResult(
      `Compound Interest\nInterest: ₹${ci.toFixed(
        2
      )}\nTotal Amount: ₹${total.toFixed(2)}`
    );
  };

  return (
    <div className="container">
      <div className="calculator">
        <h2>MRX Bank Interest Calculator</h2>

        <label>Principal Amount (₹)</label>
        <input
          type="number"
          value={principal}
          onChange={(e) => setPrincipal(e.target.value)}
        />

        <label>Rate of Interest (%)</label>
        <input
          type="number"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        />

        <label>Time (Years)</label>
        <input
          type="number"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <label>Compounding Type</label>
        <select
          value={compound}
          onChange={(e) => setCompound(Number(e.target.value))}
        >
          <option value={1}>Yearly</option>
          <option value={4}>Quarterly</option>
          <option value={12}>Monthly</option>
        </select>

        <button className="btn blue" onClick={calculateSI}>
          Calculate Simple Interest
        </button>

        <button className="btn green" onClick={calculateCI}>
          Calculate Compound Interest
        </button>

        {result && <pre className="result">{result}</pre>}
      </div>
    </div>
  );
}

export default App;
