import { useEffect, useState } from "react"
import Strength from "../components/Strength.tsx"

function Home()
{
    interface mapInterface {
        [key : number] : string
    }
    const [password, setPassword] = useState('')
    const [score, setScore] = useState(0)

    useEffect(() => {
        let sc = 0;

        if(password.match(/[a-z]/))
            sc++;
        if(password.match(/[A-Z]/))
            sc++;
        if(password.match(/[0-9]/))
            sc++;
        if(password.length>=8)
            sc++;
        if(password.match(/[^\w\s]/))
            sc+=2;

        setScore(sc)
    }, [password])

    const map : mapInterface = {
        0 : '',
        1 : 'Very weak',
        2 : 'Weak',
        3 : 'Medium',
        4 : 'Strong',
        5 : 'Very strong',
        6 : 'Ultimate'
    }

    return (
        <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-sm space-y-6">
            {
                /*
                +1 - a-z
                +1 - A-Z
                +1 - 0-9
                +1 - >=8
                +2 - special character
                */
            }
            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-600" htmlFor="password">Password</label>
                <input className="p-3 border rounded-lg outline-none focus:ring-2 focus:ring-slate-400" type="text" id="password" onChange={(e) => setPassword(e.target.value)}/>
            </div>
            <div className="flex gap-2">
                <Strength id={1} score={score} color="yellow"/>
                <Strength id={2} score={score} color="green"/>
                <Strength id={3} score={score} color="darkgreen"/>
                <Strength id={4} score={score} color="orange"/>
                <Strength id={5} score={score} color="red"/>
                <Strength id={6} score={score} color="maroon"/>
            </div>
            <div className="text-sm text-center text-slate-500">Password strength is {map[score]}</div>
        </div>
    )
}

export default Home