import { useState } from 'react'

import Form from './Form/Form'
import Result from './Result/Result'

function App() {
  const [input, setInput] = useState({
    initialValue: 0,
    yearlyValue: 0,
    interest: 0,
    duration: 0
  }) 
  
  const [invested_amount , setInvestedAmount] = useState([])
  const [earned_interest, setEarnedInterest] = useState([])
  const [total_investment, setTotalInvestment] = useState(0)

  const onCalculate = () => {
    if(input?.interest > 0 && (input?.initialValue > 0 || input?.yearlyValue > 0) && input?.duration > 0){
      calculateInvestment()
    }
  }

  const calculateInvestment = () => {
    let totalAmount = Number(input.initialValue);
    const investedAmounts = [];
    const earnedInterests = [];

    for (let i = 0; i < Number(input.duration); i++) {
      totalAmount += Number(input.yearlyValue);
      const earnedInterest = totalAmount * (Number(input.interest) / 100);
      investedAmounts.push(Number(totalAmount).toFixed(2));
      totalAmount += earnedInterest;
      earnedInterests.push(Number(earnedInterest).toFixed(2));
    }

    setInvestedAmount(investedAmounts);
    setEarnedInterest(earnedInterests);
    setTotalInvestment(Number(totalAmount).toFixed(2));
  }

  return (
    <div className="app">
      <div>
        <Form setInput={setInput} input={input} onCalculate={onCalculate}/>
        <Result invested_amount={invested_amount} earned_interest={earned_interest} total_investment={total_investment} />
      </div>
    </div>
  )
}

export default App
