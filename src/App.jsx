
import { useState, useEffect } from 'react'

function App() {

    const [toshow, settoshow] = useState("");
    const [length, setlength] = useState(8);
    const [numAllowed, setNumAllowed] = useState(false);
    const [charAllowed, setCharAllowed] = useState(false);

    let totakefrom = "abcdefghijklmnopqrstuvwxyz";
    let num = "1234567890";
    let characters = "!@#$%^&*()_+";

    const handleRequest = () => {

        let totake = totakefrom;

        if (numAllowed) {
            totake += num;
        }

        if (charAllowed) {
            totake += characters;
        }

        let ans = "";

        for (let i = 0; i < length; i++) {
            let val = Math.floor(Math.random() * totake.length);
            ans += totake[val];
        }

        settoshow(ans);
    }

    useEffect(() => {
        handleRequest();
    }, [length, numAllowed, charAllowed]);

    const handdlelength = (e) => {
        setlength(Number(e.target.value));
    }

    const handlenumAllowed = () => {
        setNumAllowed(prev => !prev);
    }

    const handleCharAllowed = () => {
        setCharAllowed(prev => !prev);
    }

    const copyPassword = () => {
        navigator.clipboard.writeText(toshow);
        alert("Password Copied!");
    }

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center">

            <div className="w-full max-w-md bg-slate-800 p-8 rounded-xl shadow-2xl">

                <h1 className="text-3xl font-bold text-center text-white mb-8">
                    Password Generator
                </h1>

                {/* Password Display */}

                <div className="flex gap-2 mb-8">

                    <input
                        type="text"
                        value={toshow}
                        readOnly
                        className="flex-1 p-3 rounded-lg bg-slate-700 text-white outline-none border border-slate-600"
                    />

                    <button
                        onClick={copyPassword}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-lg font-semibold"
                    >
                        Copy
                    </button>

                </div>

                {/* Settings */}

                <div className="space-y-6 text-white">

                    {/* Length */}

                    <div>

                        <div className="flex justify-between mb-2">

                            <label className="font-medium">
                                Password Length
                            </label>

                            <span className="text-blue-400 font-bold">
                                {length}
                            </span>

                        </div>

                        <input
                            type="range"
                            min="4"
                            max="30"
                            value={length}
                            onChange={handdlelength}
                            className="w-full accent-blue-500 cursor-pointer"
                        />

                    </div>

                    {/* Numbers */}

                    <label className="flex items-center gap-3 cursor-pointer">

                        <input
                            type="checkbox"
                            checked={numAllowed}
                            onChange={handlenumAllowed}
                            className="w-4 h-4 accent-blue-500"
                        />

                        Include Numbers

                    </label>

                    {/* Special Characters */}

                    <label className="flex items-center gap-3 cursor-pointer">

                        <input
                            type="checkbox"
                            checked={charAllowed}
                            onChange={handleCharAllowed}
                            className="w-4 h-4 accent-blue-500"
                        />

                        Include Special Characters

                    </label>

                </div>

                {/* Generate Button */}

                <button
                    onClick={handleRequest}
                    className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition duration-200"
                >
                    Generate Password
                </button>

            </div>

        </div>
    )
}

export default App
