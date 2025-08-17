function Resault({info}) {
  return (
    <div className="w-full max-w-3xl bg-white min-h-[60vh] lg:h-[80vh] self-center shadow-2xl shadow-black rounded-md overflow-hidden">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row justify-between lg:justify-evenly items-center p-4 bg-black text-white">
        <h3 className="text-xl lg:text-2xl mb-2 lg:mb-0">{info.name}</h3>
        <div className="text-sm lg:text-base text-center lg:text-left">
          <p>{info.email}</p>
          <p>Phone: {info.phone}</p>
        </div>
      </div>

      {/* Education Table */}
      <table className="w-full table-auto mt-6 text-sm lg:text-base">
        <thead>
          <tr>
            <th className="w-1/3">Degree</th>
            <th className="w-1/3">Academy</th>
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

      <div className="h-[2px] w-full bg-gray-800 my-9"></div>

      {/* Work Experience Table */}
      <table className="w-full table-auto mt-6 text-sm lg:text-base">
        <thead>
          <tr>
            <th className="w-1/3">Position</th>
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