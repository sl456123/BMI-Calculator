import React, { useState } from 'react'


const App = () => {

    const [weight, setWeight] = useState("");
    const [height, setHeight] = useState("");
    const [bmi, setBMI] = useState("");
    const [message, setMessage] = useState("");
    
    const calcBmi =(e)=>{
        
        e.preventDefault();
        if(height === "" || weight === ""){
            alert("please enter a valid height and weight ")
        }        
        else{
            let bmi = (weight/(height*height)*703)
            setBMI(bmi.toFixed(1))
        }

        if(bmi < 25){
            setMessage("you are underhealthy")
        }
        else if(bmi >=25 && bmi < 30 ){
            setMessage("You are a healthy")
        }
       else{
        setMessage("You are over weight")
       }
       setWeight("");
       setHeight("");

    }




    return(
        <div className='App'>
            <div className='container'>

                <h2>BMI Calculator</h2>
                <form onSubmit={calcBmi}>

                    <div>
                        <label>Weight (ibs)</label>
                        <input type="text" placeholder='Enter Weight value' value={weight} onChange={(e)=> setWeight(e.target.value)}/>
                    </div>

                    <div>
                        <label>Height (in)</label>
                        <input type="text" placeholder='Enter Height value' value={height}  onChange={(e)=>setHeight(e.target.value)}/>
                    </div>

                    <div>
                        <button className='btn' type='submit'>Submit</button>
                        <button className='btn btn-outline'>Reaload</button>
                    </div>

                    <div className='center'>
                        <h3>Your BMI is:{bmi}</h3>
                        <p>{message}</p> 
                    </div>
                </form>



            </div>





        </div>
    )
}

export default App