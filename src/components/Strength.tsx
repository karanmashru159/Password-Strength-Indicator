import type { strengthPropsInterface } from "../utils/interface/strengthPropsInterface.ts";

function Strength(props : strengthPropsInterface)
{
    return (
        <div className="h-2 flex-1 rounded-full bg-slate-200" style={{backgroundColor: props.score >= props.id ? props.color : "white"}}>
        </div>
    )
}

export default Strength;