function Resault({info}) {
  return (
  <div className="w-2xl bg-white h-[80vh] self-center shadow-2xl shadow-black">
    <div className="flex justify-evenly items-center w-[100%] h-30 bg-black rounded-b-2xl text-white">
      <h3 className="text-2xl">{info.name}</h3>
      <div className="">
        <p>{info.email}</p>
        <p>phone number: {info.phone}</p>
      </div>
    </div>
    <table className="w-full table-fixed mt-6">
      <thead>
        <tr>
          <th className="w-1/3">Degree or certificate</th>
          <th className="w-1/3">Academy name</th>
          <th className="w-1/3">Date</th>
        </tr>
      </thead>
      <tbody>
        {info.studyField.map((field,index)=> (
          <tr key={index} className="text-center">
            <td>{field}</td>
            <td>{info.schoolName[index]}</td>
            <td>{info.studyDate[index]}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <div className="h-0.25 w-full bg-gray-800 my-9"></div>

    <table className="w-full table-fixed mt-6">
      <thead>
        <tr>
          <th className="w-1/3">Experience</th>
          <th className="w-1/3">Company</th>
          <th className="w-1/3">Date</th>
        </tr>
      </thead>
      <tbody>
        {info.companyName.map((name,index)=> (
          <tr key={index} className="text-center">
            <td>{info.positionTitle[index]}</td>
            <td>{name}</td>
            <td>{info.workDate[index]}</td>
          </tr>
        ))}
      </tbody>
    </table>

  </div>
  )
}

export default Resault