import { useState } from 'react'
import {coffeeOptions} from '../utils/index'
import Modal from './Modal'
import Authentification from './Authentification'
import { useAuth } from '../context/AuthContext'
import { db } from '../firebase'
import { doc, setDoc } from 'firebase/firestore'

export default function CoffeeForm(props){

    const {isAuthenticated} = props
    const [modal , setModal] = useState(false)

    const [showCoffeeTypes , setShowCoffeeTypes] = useState(false)
    const [selectedCoffee , setSelectedCoffee] = useState('')
    const [costState , setCostState] = useState(0)
    const [hour , setHour] = useState(0)
    const [min , setMin] = useState(0)
    
    const {globalData , setGlobalData , globalUser} = useAuth()

    async function submitData(){
        // console.log(JSON.stringify(selectedCoffee) , costState , hour , min)
        if (!isAuthenticated){
            setModal(true)
            return
        }
        if(!selectedCoffee) return  //return if there is no selected coffee
        try{
                const newGlobalData = {
                    ...(globalData || {})
                }

                const nowTime = Date.now()
                const timeToSubstract = (hour * 60 * 60 * 1000) + (min * 60 * 1000)
                const timeStamp  = nowTime - timeToSubstract 
                
                const newData = {
                    ...selectedCoffee,
                    cost: costState,
                }

                newGlobalData[timeStamp] = newData
                
                setGlobalData(newGlobalData)

                // persistt data in firebase
                const userRef = doc(db, 'users' , globalUser.uid)
                const response = await setDoc(userRef, {
                    [timeStamp] : newData
                }, {merge: true}
            )
                setSelectedCoffee('')
                setCostState(0)
                setHour(0)
                setMin(0)

                
            }

            catch(err){
                // console.log("error error error")
                // console.log(err)
            }

    }
 
    return(
        <>
        {modal && (<Modal handleClosingModal ={()=>{
            setModal(false)
        }} >
            <Authentification handleClosingModal ={()=>{
                setModal(false)
            }} ></Authentification>
        </Modal>)}
        <div className="section-header">
            <h2> <i className="fa-solid fa-pen"></i> Start Tracking Today</h2>
        </div>
        <h4>Select Coffee type</h4>
        <div className="coffee-grid">
            {coffeeOptions.slice(0, 5).map((option , optionINX)=>{     
                return(
                    <button key={optionINX} onClick={()=>{
                        // console.log(selectedCoffee)
                        setSelectedCoffee(option)
                        setShowCoffeeTypes(false)
                    }} className={`button-card + ${selectedCoffee.name === option.name ? " coffee-button-selected" : `` }`}>
                        <h4>{option.name}</h4>
                        <p>{option.caffeine}mg </p>
                    </button>
                )
                
            })}
            <button onClick={()=>{
                setShowCoffeeTypes(true)
                // setSelectedCoffee(false)

            }} className={`button-card ${showCoffeeTypes ? ' coffee-button-selected' : ' window' }`}>
                <h4>Other</h4>
                <p>n/a</p>
            </button>
            </div>
            { showCoffeeTypes && (<select onChange={(e)=>{
                // setSelectedCoffee(`${e.target.value}`)
                // console.log(selectedCoffee)
            }} id="coffee-list" name="coffee-list">
                <option value={null}>Select Option</option>
                {coffeeOptions.map((option , optionINX)=>{
                    return(
                        <option value={option.name} key={optionINX} onClick={(e)=>{
                            setSelectedCoffee(option)
                            console.log(option)
                            }}>
                            {option.name} ({option.caffeine}mg)
                        </option>
                    )
                })}
            </select>)}
            <h4>Add the cost ($)  </h4>
            <input onChange={(e)=>{
                setCostState(e.target.value)
            }} className='w-full' min={0} type='number' placeholder='4.50' />

            <h4>Time since consumption</h4>
            <div className="time-entry">
                <div className="">
                    <h6>Hours</h6>
                    <select name="" id="hours-select" onChange={(e)=>{
                            setHour(e.target.value)
                        }}>
                        {[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23].map((hour, hourIndex)=>{
                            return(
                                <option key={hourIndex} value={hour}> {hour} </option>

                            )
                        })}
                    </select>
                </div>
                <div>
                    <h6>Minutes</h6>
                    <select className="" id="min-select" onChange={(e)=>{
                        setMin(e.target.value)
                    }}>{
                    [0,5,10,15,30,45].map((minSelected, minSelectedID)=>{
                        return(
                            <option key={minSelectedID} value={minSelected}>{minSelected}</option>
                        )
                    })
                    }</select>
                </div>
                <button onClick={submitData}>Add entry</button>
            </div>
        </>
    )
}
