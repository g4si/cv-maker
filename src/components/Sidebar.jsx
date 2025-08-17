import Forms from "./Forms"
import CareerList from "./CareerList"

function Sidebar({setInfo, info}) {
  return (
    <div className="p-4 space-y-4">
      <Forms form="personal" setInfo={setInfo} />
      <div className="w-full h-0.5 bg-indigo-400"></div>
      <Forms form="educational" setInfo={setInfo} />
      <div className="border-b border-violet-300 w-full"></div>
      <CareerList info={info} setInfo={setInfo} form="educational" />
      <div className="w-full h-0.5 bg-indigo-400"></div>
      <Forms form="practical" setInfo={setInfo} />
      <div className="border-b border-violet-300 w-full"></div>
      <CareerList info={info} setInfo={setInfo} form="practical" />
    </div>
  )
}

export default Sidebar;