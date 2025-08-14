import React, { useState } from "react";
import fields from "./assets/udyam_form.json";

const Step2Form = ({ step1Id }) => {
  const [formData, setFormData] = useState({});
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isVerified, setIsVerified] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (!step1Id) {
      setStatus({ type: "error", message: "Step1 ID is required to submit Step2" });
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/submit-step2", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, step1Id })
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus({ type: "error", message: data.error || "Submission failed" });
      } else {
        setStatus({ type: "success", message: "Step 2 submitted successfully!" });
        setFormData({});
        setIsVerified(true);
      }
    } catch (err) {
      console.error("Error submitting Step 2 form:", err);
      setStatus({ type: "error", message: "Server error. Please try again." });
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-indigo-700 text-white p-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img 
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBmaWxsPSIjRkY5OTMzIi8+CjxwYXRoIGQ9Ik0zMCAzMEM0MS4wNDU3IDMwIDUwIDIxLjA0NTcgNTAgMTBTNDEuMDQ1NyAwIDMwIDBTMTAgOC45NTQzMSAxMCAyMFMxOC45NTQzIDMwIDMwIDMwWiIgZmlsbD0iIzAwNUNCNCIvPgo8L3N2Zz4K" 
              alt="Government of India Emblem" 
              className="w-12 h-12"
            />
            <div>
              <h1 className="text-lg font-bold">सूक्ष्म, लघु और मध्यम उद्यम मंत्रालय</h1>
              <p className="text-sm">Ministry of Micro, Small & Medium Enterprises</p>
            </div>
          </div>
          <nav className="hidden md:flex space-x-6 text-sm">
            <a href="#" className="hover:text-blue-200">Home</a>
            <a href="#" className="hover:text-blue-200">NIC Code</a>
            <a href="#" className="hover:text-blue-200">Useful Documents</a>
            <a href="#" className="hover:text-blue-200">Print / Verify</a>
            <a href="#" className="hover:text-blue-200">Update Details</a>
            <a href="#" className="hover:text-blue-200">Login</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-8 text-center">
          UDYAM REGISTRATION FORM - For New Enterprise who are not Registered yet as MSME
        </h2>

        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
          {/* Form Section Header */}
          <div className="bg-green-500 text-white p-4">
            <h3 className="text-lg font-semibold">PAN Verification</h3>
          </div>

          <form className="p-6" onSubmit={handleSubmit}>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {fields.step2.map((field, index) => (
                  <div key={index} className={`flex flex-col ${field.name === 'organizationType' || field.name === 'panNumber' ? 'md:col-span-1' : ''}`}>
                    <label className="mb-2 font-semibold text-gray-700 text-sm">
                      {index + 3}. {field.label}
                    </label>
                    
                    {field.type === "select" ? (
                      <div className="relative">
                        <select
                          name={field.name}
                          required={field.required}
                          onChange={handleChange}
                          value={formData[field.name] || ""}
                          className="w-full border border-gray-300 p-3 rounded bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                        >
                          <option value="">{field.label}</option>
                          {field.options?.map((opt, i) => (
                            <option key={i} value={opt}>{i + 1}. {opt}</option>
                          ))}
                        </select>
                      </div>
                    ) : (
                      <input
                        type={field.type}
                        name={field.name}
                        maxLength={field.maxlength || ""}
                        required={field.required}
                        pattern={field.pattern || ""}
                        value={formData[field.name] || ""}
                        onChange={handleChange}
                        placeholder=""
                        className="border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* PAN Consent Checkbox */}
              <div className="mt-6">
                <label className="flex items-start space-x-3">
                  <input 
                    type="checkbox" 
                    required 
                    className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">
                    I, the holder of the above PAN, hereby give my consent...
                  </span>
                </label>
              </div>

              {/* Status / Verification Message */}
              {status.message && (
                <div className={`mt-4 p-3 rounded ${status.type === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                  {status.message}
                </div>
              )}

              {isVerified && (
                <div className="mt-6 p-4 bg-yellow-100 border-l-4 border-yellow-500 rounded">
                  <div className="text-sm">
                    <span className="bg-yellow-300 px-2 py-1 rounded font-semibold">
                      Your PAN has been successfully verified.
                    </span>
                    <span className="text-green-700 ml-2">
                      Some fields of the form will be disabled. Disabled fields will be automatically filled after verification from PAN data.
                    </span>
                  </div>
                  <div className="mt-2 text-sm text-green-700">
                    <strong>GSTIN</strong> (As per applicability of CGST Act 2017 and as notified by the ministry of MSME 
                    <span className="text-blue-600"> vide S.O. 1055(E) dated 05th March 2021</span>) is required for Udyam Registration w.e.f. 01.04.2021. You are advised to apply for GSTIN suitably to avoid any inconvenience.
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="mt-8">
                <button
                  type="submit"
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded font-semibold transition-colors duration-200"
                >
                  Continue
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h4 className="text-blue-600 font-semibold mb-4">
            Activities (NIC codes) not covered under MSMED Act, 2006 for Udyam Registration
          </h4>
        </div>
      </div>
    </div>
  );
};

export default Step2Form;





// import React, { useState } from "react";
// import fields from "./assets/udyam_form.json"

// const Step2Form = () => {
//   const [formData, setFormData] = useState({});
//   const [isVerified, setIsVerified] = useState(false);
  
//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };
  
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form Submitted:", formData);
//     // Simulate verification success
//     setIsVerified(true);
//   };

//   return (
//     <div className="min-h-screen bg-gray-100">
//       {/* Header */}
//       <header className="bg-indigo-700 text-white p-4">
//         <div className="container mx-auto flex items-center justify-between">
//           <div className="flex items-center space-x-4">
//             <img 
//               src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBmaWxsPSIjRkY5OTMzIi8+CjxwYXRoIGQ9Ik0zMCAzMEM0MS4wNDU3IDMwIDUwIDIxLjA0NTcgNTAgMTBTNDEuMDQ1NyAwIDMwIDBTMTAgOC45NTQzMSAxMCAyMFMxOC45NTQzIDMwIDMwIDMwWiIgZmlsbD0iIzAwNUNCNCIvPgo8L3N2Zz4K" 
//               alt="Government of India Emblem" 
//               className="w-12 h-12"
//             />
//             <div>
//               <h1 className="text-lg font-bold">सूक्ष्म, लघु और मध्यम उद्यम मंत्रालय</h1>
//               <p className="text-sm">Ministry of Micro, Small & Medium Enterprises</p>
//             </div>
//           </div>
//           <nav className="hidden md:flex space-x-6 text-sm">
//             <a href="#" className="hover:text-blue-200">Home</a>
//             <a href="#" className="hover:text-blue-200">NIC Code</a>
//             <a href="#" className="hover:text-blue-200">Useful Documents</a>
//             <a href="#" className="hover:text-blue-200">Print / Verify</a>
//             <a href="#" className="hover:text-blue-200">Update Details</a>
//             <a href="#" className="hover:text-blue-200">Login</a>
//           </nav>
//         </div>
//       </header>

//       {/* Main Content */}
//       <div className="container mx-auto px-4 py-8">
//         <h2 className="text-2xl font-semibold text-gray-800 mb-8 text-center">
//           UDYAM REGISTRATION FORM - For New Enterprise who are not Registered yet as MSME
//         </h2>

//         <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
//           {/* Form Section Header */}
//           <div className="bg-green-500 text-white p-4">
//             <h3 className="text-lg font-semibold">PAN Verification</h3>
//           </div>

//           <div className="p-6">
//             <div className="space-y-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 {fields.step2.map((field, index) => (
//                   <div key={index} className={`flex flex-col ${field.name === 'organizationType' || field.name === 'panNumber' ? 'md:col-span-1' : ''}`}>
//                     <label className="mb-2 font-semibold text-gray-700 text-sm">
//                       {index + 3}. {field.label}
//                     </label>
                    
//                     {field.type === "select" ? (
//                       <div className="relative">
//                         <select
//                           name={field.name}
//                           required={field.required}
//                           onChange={handleChange}
//                           className="w-full border border-gray-300 p-3 rounded bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
//                         >
//                           <option value="">{field.label}</option>
//                           {field.options?.map((opt, i) => (
//                             <option 
//                               key={i} 
//                               value={opt}
//                               className={opt.includes("Private Limited Company") ? "bg-blue-100 text-blue-800" : ""}
//                             >
//                               {i + 1}. {opt}
//                             </option>
//                           ))}
//                         </select>
//                         <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
//                           <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
//                             <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
//                           </svg>
//                         </div>
//                       </div>
//                     ) : (
//                       <input
//                         type={field.type}
//                         name={field.name}
//                         maxLength={field.maxlength || ""}
//                         required={field.required}
//                         pattern={field.pattern || ""}
//                         onChange={handleChange}
//                         placeholder={
//                           field.name === "panNumber" ? "" : 
//                           field.name === "panHolderName" ? "R" : 
//                           ""
//                         }
//                         className="border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
//                       />
//                     )}
//                   </div>
//                 ))}
//               </div>

//               {/* PAN Consent Checkbox */}
//               <div className="mt-6">
//                 <label className="flex items-start space-x-3">
//                   <input 
//                     type="checkbox" 
//                     required 
//                     className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
//                   />
//                   <span className="text-sm text-gray-700">
//                     I, the holder of the above PAN, hereby give my consent to Ministry of MSME, Government of India, for using my data/ information available in the Income Tax Returns filed by me, and also the same available in the GST Returns and also from other Government organizations, for MSME classification and other official purposes, in pursuance of the MSMED Act, 2006.
//                   </span>
//                 </label>
//               </div>

//               {/* Success Message */}
//               {isVerified && (
//                 <div className="mt-6 p-4 bg-yellow-100 border-l-4 border-yellow-500 rounded">
//                   <div className="text-sm">
//                     <span className="bg-yellow-300 px-2 py-1 rounded font-semibold">
//                       Your PAN has been successfully verified.
//                     </span>
//                     <span className="text-green-700 ml-2">
//                       Some fields of the form will be disabled. Disabled fields will be automatically filled after verification from PAN data.
//                     </span>
//                   </div>
//                   <div className="mt-2 text-sm text-green-700">
//                     <strong>GSTIN</strong> (As per applicability of CGST Act 2017 and as notified by the ministry of MSME 
//                     <span className="text-blue-600"> vide S.O. 1055(E) dated 05th March 2021</span>) is required for Udyam 
//                     Registration w.e.f. 01.04.2021. You are advised to apply for GSTIN suitably to avoid any inconvineance.
//                   </div>
//                 </div>
//               )}

//               {/* Submit Button */}
//               <div className="mt-8">
//                 <button
//                   onClick={handleSubmit}
//                   className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded font-semibold transition-colors duration-200"
//                 >
//                   Continue
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Section */}
//         <div className="mt-8 bg-white rounded-lg shadow-md p-6">
//           <h4 className="text-blue-600 font-semibold mb-4">
//             Activities (NIC codes) not covered under MSMED Act, 2006 for Udyam Registration
//           </h4>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Step2Form;