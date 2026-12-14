export default function Form({ setInput, input, onCalculate }){
    return (
        <form className="investment-form" action={onCalculate}>
            <span className="investment-form-field">
                <label htmlFor="initial-investment">Inital Investment:</label>
                <input id="initial-investment" placeholder="Enter initial investment amount" value={input?.initialValue} onChange={(e) => setInput(prev => ({...prev, initialValue: e.target.value}))} />
            </span>
            <span className="investment-form-field">
                <label htmlFor="yearly-contribution">Yearly Contribution:</label>
                <input id="yearly-contribution" placeholder="Enter montly contribution" value={input?.yearlyValue} onChange={(e) => setInput(prev => ({...prev, yearlyValue: e.target.value}))} />
            </span>
            <span className="investment-form-field">
                <label htmlFor="estimated-interest-rate">Estimated Interest Rate:</label>
                <input id="estimated-interest-rate" placeholder="Enter estimmated interest rate" value={input?.interest} onChange={(e) => setInput(prev => ({...prev, interest: e.target.value}))} />
            </span>
            <span className="investment-form-field">
                <label htmlFor="investment-duration">Investment Duration in Years:</label>
                <input id="investment-duration" placeholder="Enter investment duration" value={input?.duration} onChange={(e) => setInput(prev => ({...prev, duration: e.target.value}))} />
            </span>
            <span className="investment-form-field">
                <input type="submit" className="submit" value="CALCULATE"/>
            </span>
        </form>
    )
}