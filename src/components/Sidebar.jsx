import Forms from "./Forms"
import CareerList from "./CareerList"

function Sidebar({setInfo, info}) {
  return (
    <>
      <Forms form="personal" setInfo={setInfo} />
      <div className="w-full h-0.5 bg-indigo-400 mt-4"></div>
      <Forms form="educational" setInfo={setInfo} />
      <div  className="border-b-1 border-violet-300 w-full my-4"></div>
      <CareerList info={info} setInfo={setInfo} form="educational" />
      <div className="w-full h-0.75 bg-indigo-400 mt-4"></div>
      <Forms form="practical" setInfo={setInfo} />
      <div  className="border-b-1 border-violet-300 w-full my-4"></div>
      <CareerList info={info} setInfo={setInfo} form="practical" />
    </>
  )
}

export default Sidebar