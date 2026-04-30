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
    const [globalUser , setGlobalUser ] = useState(null)
    const [isLoading , setIsLoading] = useState(false)
    const [globalData , setGlobalData] = useState(null)

    function signUp(email , password){
        return createUserWithEmailAndPassword(auth ,email, password)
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
        // console.log("log out func finished")
        return signOut(auth)
    }
    //  everything that we pass here becomes globally available
    const value = {globalUser, isLoading , setIsLoading, setGlobalData, globalData , signUp , logIn , logOut }

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, async(user)=>{
        // console.log("current user ", user)

            if(!user){
                // console.log("no user")
                return
            }

            try{
                setIsLoading(true)

                const dockRef = doc(db, 'users' , user.uid)
                const docSnap = await getDoc(dockRef)
                let firebaseData = {}
                if (docSnap.exists()){
                    firebaseData  = docSnap.data()
                    console.log('Found user Data', firebaseData)
                }
                setGlobalUser(user)
                setGlobalData(firebaseData)
                console.log(firebaseData)

            } catch(err){
                // console.log("error in fetching ")
                // console.log(err)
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