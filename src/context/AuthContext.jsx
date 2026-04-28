import { createUserWithEmailAndPassword, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";

const AuthContext = createContext()

export function useAuth(){
    return useContext(AuthContext)
}

export function AuthProvider(props){
    const {children} = props
    const [globalUser , setGlobalUser ] = useState("")
    const [isLoading , setIsLoading] = useState(false)
    const [globalData , setGlobalData] = useState(null)

    function signUp(email , password){
        return createUserWithEmailAndPassword(email, password)
    }
    function logIn(email , password){
        return  signInWithEmailAndPassword(auth, email , password)
    }

    function resetPassword(email){
        return sendPasswordResetEmail(auth, email)

    }

    function logOut(){
        setGlobalUser(null)
        setGlobalData(null)
        return signOut
    }
    //  everything that we pass here becomes globally available
    const value = {globalUser, isLoading , setIsLoading , globalData , signUp , logIn , logOut }

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, async(user)=>{
        console.log("current user ", user)


            if(!user){
                console.log("no user")
                return
            }

            try{
                setIsLoading(true)

                const dockRef = doc(db, 'users' , user.uid)
                const docSnap = await getDoc(dockRef)

                let firebaseData = {}
                if (docSnap.exists()){
                    console.log('Found user Data')
                    firebaseData  = docSnap.data()
                }
                setGlobalData(firebaseData)
                console.log('Data fetched successfully', firebaseData)

            } catch(err){
                console.log("error in fetching ")
                console.log(err)
            }
            finally{
                setIsLoading(false)

            }

        })

        return unsubscribe
    }, [])
    return(
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )

}