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
            // console.log("fail")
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
            // console.log(err)
        }
        finally{
            setAuthentificating(false)
        }


    }

    return(
                <>
            <h2 className="sign-up-text">{isRegistration ? 'Sign Up' : 'Login'}</h2>
            <p>{isRegistration ? 'Create an account!' : 'Sign in to your account!'}</p>
            <input value={email} onChange={(e) => { setEmail(e.target.value) }} placeholder="Email" />
            <input value={password} onChange={(e) => { setPassword(e.target.value) }} placeholder="********" type="password" />
            <button onClick={handleAuthentification}><p>{authentificating ? 'Authenticating...' : 'Submit'}</p></button>
            <hr />
            <div className="register-content">
                <p>{isRegistration ? 'Already have an account?' : 'Don\'t have an account?'}</p>
                <button onClick={() => { setIsRegistration(!isRegistration) }}><p>{isRegistration ? 'Sign in' : 'Sign up'}</p></button>
            </div>
        </>
    )
}