import { useAuth } from "../context/AuthContext";
import { calculateCoffeeStats, calculateCurrentCaffeineLevel, coffeeConsumptionHistory, getCaffeineAmount, timeSinceConsumption } from "../utils";

export default function History(){
    const {globalData} = useAuth()
    return(
        <>
        <div className="section-header">
            
            <h2> <i className="fa-solid fa-clock"></i> History</h2>
        </div>
        <p><i>Hower for more information!</i></p>
        <div className="coffee-history">
            {Object.keys(globalData).sort((a , b)=>  b - a ).map((UtcTime , coffeeIndex)=>{

                const coffee = globalData[UtcTime]
                const timeSinceConsumptionData = timeSinceConsumption(UtcTime)
                const originalAmount =  getCaffeineAmount(coffee.name)
                const remainingAmount = calculateCurrentCaffeineLevel({
                    [UtcTime] : coffee
                    })
                const summary = `${coffee.name} | ${timeSinceConsumptionData} | $${coffee.cost}  | ${remainingAmount} mg | ${originalAmount}mg `
                return(

                    <div title={summary} key={coffeeIndex}>

                        <i className="fa fa-solid fa-mug-hot"></i>
                            
                    </div>
                )
            })}
        </div>


        </>
    )
}