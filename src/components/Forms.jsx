import { useRef, useState } from "react";

function Forms({form, setInfo}) {
  const inputRefs = useRef([]);
  const isValid = useRef(false)
  const [error, setError] = useState({
    emailError: undefined,
    phoneError: undefined,
  })

  let texts = [];
  let inpTypes = [];
  let ids = [];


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

  function handleChange(e) {
    const idd = e.target.id;
    const val = e.target.value;
    const val0 = inputRefs.current[0].value;
    const val1 = inputRefs.current[1].value;
    const val2 = inputRefs.current[2].value;
    
    // this is for UI validation
    if (form === "personal") {
      if (idd === "email") {
        if (!val.includes('@') || !val.endsWith(".com")) {
          setError(prev => ({...prev, emailError: "email must containes '@' and '.com' at the end"}))
        } else {
          setError(prev => ({...prev, emailError: undefined}))
        }
      } else if (idd === "phone") {
        if (!/^09\d*$/g.test(val)) {
          setError(prev=> ({...prev, phoneError: "this field only contains number Ex: 09123456789"}))
        } else {
          setError(prev=> ({...prev, phoneError: undefined}))
        }
      }
    }

    // this is for submit validation
    if (val0 !== "" && val1 !== "" && val2 !== "" ) {
      if(form === "personal") {
        isValid.current = val1.includes('@') && val1.endsWith(".com") && /^09\d*$/g.test(val2);
      } else {
        isValid.current = true;
      }
    } else {
      isValid.current = false;
    }
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!isValid.current){
      return 0
    }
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
      <form noValidate action="#" name="" onSubmit={(e)=>onSubmit(e)}>
        {texts.map((text,index)=> (
          <div key={ids[index]}>
          <label htmlFor={ids[index]} className="flex justify-between text-white mt-6">
            <span className="text-sm">{text} (required)</span>
            <input 
              id={ids[index]} 
              type={inpTypes[index]} 
              name={ids[index]} 
              ref={(el) => inputRefs.current[index] = el} // Use callback ref here
              onChange={handleChange}
              className="bg-indigo-800 rounded-sm border-1 border-violet-300" 
              required
            /> 
          </label>
          {error[ids[index]+"Error"] !== undefined && <div className="border-4 mt-4 border-red-950 bg-red-500 text-red-100 p-1">{error[ids[index]+"Error"]}</div>}
          </div>
        ))}

        <button className="border-3 border-violet-300 rounded-3xl text-white px-4 py-1 mt-6 hover:shadow-[0_0_4px_1px_white] hover:shadow-amber-50 transition duration-300 active:bg-white active:text-indigo-800" >{form === "personal" ? "Submit" : "Add"}</button>
      </form>
    </div>
  )
}

export default Forms;