import './App.css'
import './fanta.css'
import Layout from './conponents/Layout'
import Hero from './conponents/Hero'
import CoffeeForm from './conponents/CoffeForm'
import Stats from './conponents/Stats'
import History from './conponents/History'
import Modal from './conponents/Modal'
import Authentification from './conponents/Authentification'
import { useAuth } from "./context/AuthContext"
import { coffeeConsumptionHistory } from './utils'

function App() {
  const {globalUser , isLoading , globalData  } = useAuth()
  // let globalData = coffeeConsumptionHistory
  const isAuthenticated = globalUser
  const isData = globalData && !!Object.keys(globalData || {}).length 

  const AuthentificationContent = (
    <>
      <Stats></Stats>
      <History></History>
    </>
  )

  // console.log(globalData)
  // console.log(!!isAuthenticated , isData , !!AuthentificationContent)
  return (
    <>


    <Layout>
      <Hero></Hero>
      <CoffeeForm isAuthenticated={isAuthenticated} />
      {(isAuthenticated && isLoading) && (
        <p>Loading data...</p>
      )}
      {(isAuthenticated && isData) && (AuthentificationContent)}
    </Layout>   

    </>

       
  )
}

export default App
