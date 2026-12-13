import { useState, useEffect } from 'react'
import './App.css'

function App() {

    const [toshow, settoshow] = useState("");

    const [length, setlength] = useState(8);

    const [numAllowed, setNumAllowed] = useState(false);

    const [charAllowed, setCharAllowed] = useState(false);


    let totakefrom = "abcdefghijklmnopqrstuvwxyz";

    let num = "1234567890";

    let characters = "!@#$%^&*()_+";


    // Password Generation Function

    const handleRequest = () => {

        let totake = totakefrom;

        if (numAllowed) {
            totake = totake + num;
        }

        if (charAllowed) {
            totake = totake + characters;
        }

        let ans = "";

        for (let i = 0; i < length; i++) {

            let val = Math.floor(Math.random() * totake.length);

            ans = ans + totake[val];

        }

        settoshow(ans);

    }


    // Automatically generate password when settings change

    useEffect(() => {

        handleRequest();

    }, [length, numAllowed, charAllowed]);


    // Length Handler

    const handdlelength = (e) => {

        setlength(Number(e.target.value));

    }


    // Number Checkbox Handler

    const handlenumAllowed = () => {

        setNumAllowed(prev => !prev);

    }


    // Special Character Handler

    const handleCharAllowed = () => {

        setCharAllowed(prev => !prev);

    }


    // Copy Password

    const copyPassword = () => {

        navigator.clipboard.writeText(toshow);

        alert("Password Copied!");

    }


    return (

        <div className="container">

            <h1>Password Generator</h1>

            <div className="password-box">

                <input
                    type="text"
                    value={toshow}
                    readOnly
                />

                <button onClick={copyPassword}>
                    Copy
                </button>

            </div>


            <div className="settings">

                <label>

                    Length: {length}

                    <input
                        type="range"
                        min="4"
                        max="30"
                        value={length}
                        onChange={handdlelength}
                    />

                </label>


                <label>

                    <input
                        type="checkbox"
                        checked={numAllowed}
                        onChange={handlenumAllowed}
                    />

                    Include Numbers

                </label>


                <label>

                    <input
                        type="checkbox"
                        checked={charAllowed}
                        onChange={handleCharAllowed}
                    />

                    Include Special Characters

                </label>

            </div>


            <button
                className="generate"
                onClick={handleRequest}
            >

                Generate Password

            </button>

        </div>

    )

}

export default App