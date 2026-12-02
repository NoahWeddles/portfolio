const lights = 3
export default function Lights(){
    return(
        <>
            <div className="flex justify-center items-center">
                {Array.from({length:lights},(_,i)=>(
                    <div>

                    </div>
                ))}
            </div>
        </>
    )
}
function Light(){

}