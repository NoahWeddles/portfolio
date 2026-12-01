import FunText from "./FunText"
export default function App() {

  return (
    <>
        <div className="w-screen h-screen flex justify-center items-center">
            {/* left side */}
            <div className="left w-150 h-full bg-amber-50 flex gap-4 flex-col justify-start items-start p-10 pt-18 selection:bg-red-200">
                <div className="name-title text-4xl font-bold">
                    <FunText text={"Noah Weddles"}/>
                </div>
                <h2 className="swe-title text-2xl text-gray-600">
                    Software Engineer
                </h2>
                <h2 className="location-title text-2xs text-gray-600 italic">
                    Yuba City, California, US
                </h2>
                <p className="description text-xl">
                    Im a software engineer who likes graphics programming and web dev
                </p>
            </div>
            {/* right side */}
            <div className="right w-full h-full bg">

            </div>
        </div>
    </>
  )
}
