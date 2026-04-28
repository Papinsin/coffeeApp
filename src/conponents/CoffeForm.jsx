import { useState } from 'react'
import {coffeeOptions} from '../utils/index'
import Modal from './Modal'
import Authentification from './Authentification'


export default function CoffeeForm(props){

    const {isAuthenticated} = props
    const [modal , setModal] = useState(false)

    const [showCoffeeTypes , setShowCoffeeTypes] = useState(false)
    const [selectedCoffee , setSelectedCoffee] = useState("Latte")
    const [costState , setCostState] = useState(0)
    const [hour , setHour] = useState(0)
    const [min , setMin] = useState(0)
    
    function submitData(){
        console.log(selectedCoffee , costState , hour , min)
        if (!isAuthenticated){
            setModal(true)
            return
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

                        setSelectedCoffee(option)
                        setShowCoffeeTypes(false)
                    }} className={`button-card + ${selectedCoffee.name === option.name ? " coffee-button-selected" : `` }`}>
                        <h4>{option.name}</h4>
                        <h4>{selectedCoffee.name === option.name ? `${option.name}` : "selected" }</h4>
                        <p>{option.caffeine}mg </p>
                    </button>
                )
                
            })}
            <button onClick={()=>{
                setShowCoffeeTypes(true)
                setSelectedCoffee(false)

            }} className={`button-card ${showCoffeeTypes ? ' coffee-button-selected' : ' window' }`}>
                <h4>Other</h4>
                <p>n/a</p>
            </button>
            </div>
            { showCoffeeTypes && (<select onChange={(e)=>{
                setSelectedCoffee(e.target.value)
            }} id="coffee-list" name="coffee-list">
                <option value={null}>Select Option</option>
                {coffeeOptions.map((option , optionINX)=>{
                    return(
                        <option value={option.name} key={optionINX}>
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