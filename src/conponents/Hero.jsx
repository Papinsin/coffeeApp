
export default function Hero(){

    return(
        <>
            <h1>Coffee tracking for Coffee <abbr title="an enthusiast or devotee">Fiends
                </abbr> !</h1>
            <div className="benefits-list">
                <h3 className="font-bolder"> Try <span className="text-gradient">Coffiend</span> and start ...</h3>
                <p>✅ Tracking every coffee</p>
                <p>✅ Measuring blood caffeine levels</p>
                <p>✅ Costing and quantifying your addiction </p>
            </div>
            <div className="card info-card">
                <div>
                    <h3> <i className="fa-solid fa-circle-info"></i> Did you know ...</h3>
                    
                </div>
                <h5>That caffeine's half-life is about 5 hours ? </h5>
                <p>This meanis that after 5 hours, half the caffeine you consumed is still
                    in your system, keeping you alert longer! So if you dring a cup of coffee with 
                    200 mg of caffeine, 5 hours later, you will stil have about 100 mg of caffeine in your system
                </p>

            </div>
        </>
    )
}