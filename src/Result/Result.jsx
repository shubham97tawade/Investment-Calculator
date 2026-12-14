export default function Result({invested_amount, earned_interest, total_investment}) {
    return (
        <table className="investment-result-details">
            <thead>
                <tr>
                    <th>Year</th>
                    <th>Invested Amount</th>
                    <th>Interest</th>
                    <th>Investment Value</th>
                </tr>
            </thead>
            {invested_amount?.length <= 0 ? <></> :
            <tbody>
                {invested_amount?.map((amount, key) => (
                    <tr key={key}>
                        <td>{key + 1}</td>
                        <td>{invested_amount[key]}</td>
                        <td>{earned_interest[key]}</td>
                        <td>{(Number(invested_amount[key]) + Number(earned_interest[key])).toFixed(2)}</td>
                    </tr>
                ))}
            </tbody>}
            <tfoot>
                {total_investment > 0 && 
                    <tr>
                        <td>Total Investment:</td>
                        <td colSpan={3}>{total_investment}</td>
                    </tr>
                }
            </tfoot>
        </table>
    )
}