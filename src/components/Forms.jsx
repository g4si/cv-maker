import { useRef } from "react";

function Forms({form, setInfo}) {
  const inputRefs = useRef([]);
  let texts = []
  let inpTypes = []
  let ids = []

  if ( form === "personal" ) {
    texts = ["Enter your complete Name:", "Enter your Email address:", "Enter your phone Number:"]
    inpTypes = ["text", "email", "tel"]
    ids = ["name","email","phone"]
  } 
  else if( form === "educational") {
    texts = ["School name:", "Field of Study:", "When did you Study?"]
    inpTypes = ["text","text","date"]
    ids = ["schoolName","studyField","studyDate"]
  }
  else if ( form === "practical" ) {
    texts = ["Company name:", "Position title:", "When did you worked for company?"]
    inpTypes = ["text","text","date"]
    ids = ["companyName","positionTitle","workDate"]
  }

  // Remove the entire 'if' block that was here—it caused the hook error

  function onSubmit(e) {
    e.preventDefault();
    
    if ( form === "personal") {
      const formData = new FormData(e.target);
      const data = Object.fromEntries(formData); // Converts form data to an object
      setInfo((prev) => ({ ...prev, ...data }));
    }
    else if ( form === "educational" ) {
      const newSchoolName = inputRefs.current[0]?.value || "";
      const newStudyField = inputRefs.current[1]?.value || "";
      const newStudyDate = inputRefs.current[2]?.value || ""

      setInfo(prev=> ({
        ...prev,
        schoolName: [...(prev.schoolName || []), newSchoolName ],
        studyField: [...(prev.studyField || []), newStudyField],
        studyDate: [...(prev.studyDate || []), newStudyDate]
      }))
    }
    else if (form === "practical") {
      const newCompanyName = inputRefs.current[0]?.value || "";
      const newPositionTitle = inputRefs.current[1]?.value || "";
      const newWorkDate = inputRefs.current[2]?.value || ""

      setInfo(prev=> ({
        ...prev,
        companyName: [...(prev.companyName || []), newCompanyName ],
        positionTitle: [...(prev.positionTitle || []), newPositionTitle],
        workDate: [...(prev.workDate || []), newWorkDate]
      }))
    }

  }

  return(
    <div className="mx-4">
      <form action="#" name="" onSubmit={(e)=>onSubmit(e)}>
        {texts.map((text,index)=> (
          <label key={ids[index]} htmlFor={ids[index]} className="flex justify-between text-white mt-6">
            {text}
            <input 
              id={ids[index]} 
              type={inpTypes[index]} 
              name={ids[index]} 
              ref={(el) => inputRefs.current[index] = el} // Use callback ref here
              className="bg-indigo-800 rounded-sm border-1 border-violet-300" 
              required
            />
          </label>
        ))}

        <button className="border-3 border-violet-300 rounded-3xl text-white px-4 py-1 mt-6 hover:shadow-[0_0_4px_1px_white] hover:shadow-amber-50 transition duration-300 active:bg-white active:text-indigo-800" >{form === "personal" ? "Submit" : "Add"}</button>
      </form>
    </div>
  )
}

export default Forms;