import Display from './components/Display'
import { useState } from 'react';
import ButtonContainer from './components/ButtonsContainer'

function App() {
 
let [calcValue,setCalcValue]=useState("");

const onButtonClick=(buttonText) =>{
  console.log("Button clicked : "+buttonText)

  if(buttonText=='C'){
    setCalcValue("")

  }
    else if(buttonText=='='){
      const result=eval(calcValue);
        setCalcValue(result)
    }

    else{
    setCalcValue(calcValue+buttonText)
  }

  
}

  return <>
  
  <Display displayValue={calcValue}
           onButtonClick={onButtonClick} ></Display>

  </>

     
   
}

export default App
