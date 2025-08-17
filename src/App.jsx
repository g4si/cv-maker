import { useState } from 'react';
import Header from "./components/Header";
import Resault from "./components/Resault";
import Sidebar from "./components/Sidebar";

function App() {
  const [info,setInfo] = useState({
    name: "Ahmadreza Garusi",
    email: "ahmadgharosi@gmail.com",
    phone: "09195330306",
    schoolName: ["Barikbin"],
    studyField: ["Computer Science"],
    studyDate: ["-"],
    companyName: ["ruyintan"],
    positionTitle: ["Teacher"],
    workDate: ["-"]
  }) 

  return (
    <div className="grid lg:grid-rows-[auto,1fr] grid-rows-[auto,auto,fr1] lg:grid-cols-3 grid-cols-1 w-full min-h-screen">

      {/* Header */}
      <div className="bg-indigo-900 col-span-2 lg:col-span-full border-b-2 border-violet-300 lg:rounded-br-md text-center">
        <Header />
      </div>

      {/* Sidebar */}
      <div className="bg-indigo-900 h-full lg:h-[92vh] lg:row-start-2 lg:border-r-2 lg:rounded-r-md border-violet-300 
                      m-0 overflow-auto scrollbar-hidden scrollbar-none 
                      [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <Sidebar setInfo={setInfo} info={info} />
      </div>

      {/* Main Content */}
      <div className="flex justify-center items-start lg:items-center w-full col-span-2 p-4">
        <Resault info={info} />
      </div>
    </div>
  );
}


export default App;