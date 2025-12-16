import React, { useState } from "react";
import "./../style/Calculator.scss";
const Calculator = () => {
  const [loanAmt, setLoadAmt] = useState();
  const [annualInterest, setAnnualInterest] = useState();
  const [year, setYear] = useState();
  const [monthlyPayment, setMonthlyPay] = useState(0);
  const [totalPay, setTotalPay] = useState(0);
  const [totalInt, setTotalInt] = useState(0);
  const [laoding, setLoading] = useState(false);

  const handleCalculation = () => {
    if (typeof (loanAmt || annualInterest || year) !== Number) {
      alert("Invalid Input");
    }
    let mpay = loanAmt * (annualInterest / 100 / year);
    let tpay = mpay * year * 12;
    let tInterest = tpay - loanAmt;

    setMonthlyPay(mpay);
    setTotalPay(tpay);
    setTotalInt(tInterest);
    setLoading(true);
  };

  return (
    <div className="main-container">
      <div className="cal-container">
        <h2>EMI Calculator</h2>

        <div className="cal-input-container">
          <div className="cal-input-content">
            <span>Loan Amount (Rs.)</span>
            <input
              type="number"
              placeholder="e.g.,25000"
              name="loanAmt"
              value={loanAmt}
              onChange={(e) => setLoadAmt(e.target.value)}
              required
            />
          </div>

          <div className="cal-input-content">
            <span>Annual Interest Rate (%)</span>
            <input
              type="number"
              placeholder="e.g., 6.5"
              name="annualInterest"
              value={annualInterest}
              onChange={(e) => setAnnualInterest(e.target.value)}
              required
            />
          </div>

          <div className="cal-input-content">
            <span>Loan Term (Years)</span>
            <input
              type="number"
              placeholder="e.g., 30"
              name="years"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              required
            />
          </div>

          <div className="cal-btn-container">
            <button className="" onClick={handleCalculation}>
              Calculate
            </button>
          </div>
        </div>
        {laoding == true && (
          <>
            <hr />
            <div className="result-container">
              <span>
                <b>Monthy Payment:</b> Rs.
                {monthlyPayment}
              </span>
              <span>
                <b>Total Payment:</b> Rs.{totalPay}
              </span>
              <span>
                <b>Total Interest:</b> Rs.{totalInt}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Calculator;
