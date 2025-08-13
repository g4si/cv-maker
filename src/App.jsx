import { useState } from 'react';
import Header from "./components/Header";
import Resault from "./components/Resault";
import Sidebar from "./components/Sidebar";

function App() {
  const [info,setInfo] = useState({
    name: "Ahmadreza Garusi",
    email: "ahmadgharosi@gmail.com",
    phone: "09195330306",
    schoolName: [
      "Barikbin"
    ],
    studyField: [
      "Computer Sience",
    ],
    studyDate: [
      "-"
    ],
    companyName: [
      "ruyintan"
    ],
    positionTitle: [
      "Teacher"
    ],
    workDate: [
      "-"
    ]
  }) 


  return (
    <div className="grid grid-rows-[auto,1fr] grid-cols-3 w-[100%]">

      <div className="bg-indigo-900 col-span-3 border-b-2 border-violet-300 rounded-br-md text-center">
        <Header />
      </div>

      <div className="bg-indigo-900 h-[92vh] row-start-2 border-r-2 rounded-r-md border-violet-300 m-0 overflow-auto scrollbar-hidden scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <Sidebar setInfo={setInfo} info={info} />
      </div>

      <div className="flex justify-center items-center w-[100%] col-span-2">
        <Resault info={info} />
      </div>
    </div>
  );
}

export default App;