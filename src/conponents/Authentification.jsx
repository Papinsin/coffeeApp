import { useState } from "react"
import { useAuth } from "../context/AuthContext"

export default function Authentification(props){
    const {handleClosingModal} = props
    const [isRegistration , setIsRegistration] = useState(false)
    const [email , setEmail] = useState("")
    const [password , setPassword] = useState('')
    const [authentificating , setAuthentificating] = useState(false)

    const {signUp , logIn} = useAuth()
    async function handleAuthentification(params) {
        if(!email || !email.includes('@') || !password || password.length < 6 || authentificating ) {
            console.log("fail")
            return
        }

        try{
            setAuthentificating(true)

            if(isRegistration){
                await signUp(email , password)
            }else{
                await logIn(email , password)
            }
            handleClosingModal()
        } catch (err){
            console.log(err)
        }
        finally{
            setAuthentificating(false)
        }


    }

    return(
        <>
            <h2 className="sign-up-text">{isRegistration ? "Sign up" : "Log in "}</h2>
            <p>{ isRegistration ? "Already create your account" : "Log into your account" } </p>
            <input type="text" placeholder="Email" value={email}  
            onChange={(e)=>{setEmail(e.target.value)}}/>
            <input type="password" name="password" id="" placeholder="****" value={password}
            onChange={(e)=>{setPassword(e.target.value)}}/>

            <button onClick={()=>{
                handleAuthentification()
                }}><p>{authentificating ? 'Authentification...' : 'Submit' }</p></button>
            <hr />
            <div className="register-content">
                <p>{ isRegistration ? "Have an existing account ?" : "Want to create an account ?" }</p>
                <button onClick={()=>{
                    setIsRegistration((isRegistration) => !isRegistration)
                }}><p>{isRegistration ? "Log in" : "Sign up"}</p></button>
            </div>
        
        </>
    )
}