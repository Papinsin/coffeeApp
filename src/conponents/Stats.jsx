import { calculateCoffeeStats, calculateCurrentCaffeineLevel, coffeeConsumptionHistory, getTopThreeCoffees, statusLevels } from "../utils"

function StatCard(props){
    const {lg , title , children} = props 

    return(
        <div className={`stat stat-card ${lg ? ' col-span-2 ' : ' ' }`}>
            <h2>{title}</h2>
            {children}
        </div>
    )
}
 
function StatTable(){
    return(
                    <table>
                        <thead>
                            <tr>
                                <th>Coffee Name</th>
                                <th>Number of Purchases</th>
                                <th>Percentage of total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {getTopThreeCoffees(coffeeConsumptionHistory).map(
                                (coffee , coffeeIndex)=>{
                                return(
                                    <>
                                    <tr key={coffeeIndex}>
                                        <td>{coffee.coffeeName}</td>
                                        <td>{coffee.count}</td>
                                        <td>{coffee.percentage}</td>
                                    </tr>
                                    </>
                                )
                            })}
                        </tbody>
                    </table>
    )
}

export default function Stats(){
    const stats = calculateCoffeeStats(coffeeConsumptionHistory)
    console.log(stats)
    const coffeineLevel = calculateCurrentCaffeineLevel(coffeeConsumptionHistory)
    const warnignLvl = coffeineLevel < statusLevels.low.maxLevel ? "low" :
    coffeineLevel < statusLevels.moderate.maxLevel ? "modereate" : "high"

    return(
        <>
            <div className="sectionHeader">
                <i className= 'fa-solid fa-chart-simple' ></i>
                <h2>Stats</h2>
            </div>
            <div className="stats-grid">
                <StatCard lg title='Active Caffeine Level'>
                    <div className="status">
                        <p><span className="stat-text">{coffeineLevel}</span>mg</p>
                        <h5 style={{color: statusLevels[warnignLvl].color,
                        background:statusLevels[warnignLvl].background}}>Low</h5>
                        <p>{statusLevels[warnignLvl].description}</p>
                    </div>
                </StatCard>
                <StatCard title='Daily Caffeine'>
                    <p><span className="stat-text">{stats.daily_caffeine}</span>mg</p>
                </StatCard>
                <StatCard title='Avg # of Coffees '>
                    <p><span className="stat-text">{stats.average_coffees}</span></p>
                </StatCard>
                <StatCard title='Daily Cost ($)'>
                    <p>$ <span className="stat-text">{stats.daily_cost}</span>mg</p>
                </StatCard>
                <StatCard title='Total Cost'>
                    <p>$ <span className="stat-text">{stats.total_cost }</span>mg</p>
                </StatCard>
                <StatTable>

                </StatTable>
            </div>
        </>
    )
}