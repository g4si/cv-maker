import { useState } from 'react';

function CareerList({ setInfo, info, form }) {
  // Validate form type
  if (form !== 'educational' && form !== 'practical') {
    return <div>Invalid form type provided</div>;
  }

  // State to track the index of the item being edited and edited values
  const [editIndex, setEditIndex] = useState(null);
  const [editValues, setEditValues] = useState({});

  // Assign names with validation
  const names =
    form === 'educational'
      ? Array.isArray(info.studyField)
        ? info.studyField
        : []
      : Array.isArray(info.positionTitle)
      ? info.positionTitle
      : [];

  function handleDelete(i) {
    if (form === 'educational') {
      if (
        !Array.isArray(info.studyField) ||
        !Array.isArray(info.schoolName) ||
        !Array.isArray(info.studyDate)
      ) {
        return;
      }
      setInfo((prev) => ({
        ...prev,
        studyField: prev.studyField.filter((_, index) => index !== i),
        schoolName: prev.schoolName.filter((_, index) => index !== i),
        studyDate: prev.studyDate.filter((_, index) => index !== i),
      }));
    } else if (form === 'practical') {
      if (
        !Array.isArray(info.positionTitle) ||
        !Array.isArray(info.companyName) ||
        !Array.isArray(info.workDate)
      ) {
        return;
      }
      setInfo((prev) => ({
        ...prev,
        positionTitle: prev.positionTitle.filter((_, index) => index !== i),
        companyName: prev.companyName.filter((_, index) => index !== i),
        workDate: prev.workDate.filter((_, index) => index !== i),
      }));
    }
  }

  function handleEdit(index) {
    // Initialize edit form with current values
    if (form === 'educational') {
      setEditValues({
        studyField: info.studyField[index] || '',
        schoolName: info.schoolName[index] || '',
        studyDate: info.studyDate[index] || '',
      });
    } else if (form === 'practical') {
      setEditValues({
        positionTitle: info.positionTitle[index] || '',
        companyName: info.companyName[index] || '',
        workDate: info.workDate[index] || '',
      });
    }
    setEditIndex(index);
  }

  function handleSave() {
    // Update parent state with edited values
    if (form === 'educational') {
      setInfo((prev) => ({
        ...prev,
        studyField: prev.studyField.map((val, i) =>
          i === editIndex ? editValues.studyField : val
        ),
        schoolName: prev.schoolName.map((val, i) =>
          i === editIndex ? editValues.schoolName : val
        ),
        studyDate: prev.studyDate.map((val, i) =>
          i === editIndex ? editValues.studyDate : val
        ),
      }));
    } else if (form === 'practical') {
      setInfo((prev) => ({
        ...prev,
        positionTitle: prev.positionTitle.map((val, i) =>
          i === editIndex ? editValues.positionTitle : val
        ),
        companyName: prev.companyName.map((val, i) =>
          i === editIndex ? editValues.companyName : val
        ),
        workDate: prev.workDate.map((val, i) =>
          i === editIndex ? editValues.workDate : val
        ),
      }));
    }
    // Exit edit mode
    setEditIndex(null);
    setEditValues({});
  }

  function handleCancel() {
    // Exit edit mode without saving
    setEditIndex(null);
    setEditValues({});
  }

  function handleInputChange(e) {
    const { name, value } = e.target;
    setEditValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  return (
    <ol className="mx-4 my-4 bg-indigo-400">
      {names.map((name, index) => (
        <li
          key={index} // Replace with unique ID if available
          className="flex justify-between items-center border-4 p-4 border-indigo-900 text-white"
        >
          {editIndex === index ? (
            <div className="flex flex-col w-full">
              {form === 'educational' ? (
                <>
                  <input
                    type="text"
                    name="studyField"
                    value={editValues.studyField}
                    onChange={handleInputChange}
                    className="mb-2 p-2 border-2 border-indigo-900 rounded text-black"
                    placeholder="Field of Study"
                  />
                  <input
                    type="text"
                    name="schoolName"
                    value={editValues.schoolName}
                    onChange={handleInputChange}
                    className="mb-2 p-2 border-2 border-indigo-900 rounded text-black"
                    placeholder="School Name"
                  />
                  <input
                    type="date"
                    name="studyDate"
                    value={editValues.studyDate}
                    onChange={handleInputChange}
                    className="mb-2 p-2 border-2 border-indigo-900 rounded text-black"
                    placeholder="Study Date"
                  />
                </>
              ) : (
                <>
                  <input
                    type="text"
                    name="positionTitle"
                    value={editValues.positionTitle}
                    onChange={handleInputChange}
                    className="mb-2 p-2 border-2 border-indigo-900 rounded text-black"
                    placeholder="Position Title"
                  />
                  <input
                    type="text"
                    name="companyName"
                    value={editValues.companyName}
                    onChange={handleInputChange}
                    className="mb-2 p-2 border-2 border-indigo-900 rounded text-black"
                    placeholder="Company Name"
                  />
                  <input
                    type="date"
                    name="workDate"
                    value={editValues.workDate}
                    onChange={handleInputChange}
                    className="mb-2 p-2 border-2 border-indigo-900 rounded text-black"
                    placeholder="Work Date"
                  />
                </>
              )}
              <div className="flex justify-end">
                <button
                  aria-label="Save changes"
                  className="border-2 border-violet-300 rounded-3xl bg-green-600 px-4 py-1 mr-1 hover:shadow-[0_0_4px_1px_white] transition duration-300 active:bg-white active:text-indigo-800"
                  onClick={handleSave}
                >
                  Save
                </button>
                <button
                  aria-label="Cancel editing"
                  className="border-2 border-violet-300 rounded-3xl bg-gray-600 px-4 py-1 hover:shadow-[0_0_4px_1px_white] transition duration-300 active:bg-white active:text-indigo-800"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <span>{name}</span>
              <div>
                <button
                  aria-label={`Delete ${name}`}
                  className="border-2 border-violet-300 rounded-3xl bg-red-600 px-4 py-1 mr-1 hover:shadow-[0_0_4px_1px_white] transition duration-300 active:bg-white active:text-indigo-800"
                  onClick={() => handleDelete(index)}
                >
                  Delete
                </button>
                <button
                  aria-label={`Edit ${name}`}
                  className="border-2 border-violet-300 rounded-3xl bg-yellow-600 px-4 py-1 hover:shadow-[0_0_4px_1px_white] transition duration-300 active:bg-white active:text-indigo-800"
                  onClick={() => handleEdit(index)}
                >
                  Edit
                </button>
              </div>
            </>
          )}
        </li>
      ))}
    </ol>
  );
}

export default CareerList;