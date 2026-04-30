import { useState } from "react"
import Authentification from "./Authentification"
import Modal from "./Modal"
import { useAuth } from "../context/AuthContext"

export default function Layout(props){
    const {children } = props
    
    const [showModel , setShowModel] = useState(false)
    const {globalUser , logOut} = useAuth()   
    const header = (
        <header className="flex">
            <div>
                <h1 className="text-gradient flex">Coffee App</h1>
                <p>For Coffee Insatiates </p>
            </div>
            { !globalUser ? (            
             <button onClick={()=>{
                // console.log(globalUser)
                setShowModel(true)
            }}>
                <p>Sign up free <i className="fa-solid fa-mug-hot"></i> </p>
            </button>) :( <button onClick={()=>{
                // console.log("logging out")
                setShowModel(false)
                logOut()
            }}>
                <p>Logout <i className="fa-solid fa-arrow-right-from-bracket"></i> </p>
            </button>)
            
        }
        </header>
)

const footer = (
    <footer>
        <br />
        <p>Check out my other projects on <a href="https://github.com/Papinsin/" target="_blank">GitHub</a></p>
    </footer>
)


return(
        <>
        { showModel && ( <Modal handleClosingModal={()=>{setShowModel(false)}}>

            <Authentification handleClosingModal={()=>{
                setShowModel(false)}} >

            </Authentification>
        </Modal>)}
        {header}
        <main>
            {children}
        </main>
        
        {footer}
        </>
    )
}