import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'


function App() {
    const [count, setCount] = useState(0);
    const incclick = ()=>{
        if(count<=10){
            setCount(count+1);
        }
    }

    const decclick = ()=>{
        if(count>0){
          setCount(count-1);
        }
    }
    return(
      <>

         <h3>{count}</h3>
         <button onClick={incclick}>increase</button>
          <br />
         <button onClick={decclick}>decrese</button>

      </>
    )
}

export default App
