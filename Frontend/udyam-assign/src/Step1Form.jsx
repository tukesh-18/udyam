
import React, { useState } from "react";
import fields from "./assets/udyam_form.json";

const Step1Form = ({ onNext }) => {
    const [formData, setFormData] = useState({});
    const [status, setStatus] = useState({ type: "", message: "" });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ type: "", message: "" });

        try {
            const res = await fetch("http://localhost:5000/api/submit-step1", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            const data = await res.json();
            console.log("Step1 API response:", data);

            if (res.ok && data.step1Id) {
                setStatus({ type: "success", message: "Form submitted successfully!" });
                setFormData({});
                // Pass Step1 ID to parent
                onNext(data.step1Id);
            } else {
                setStatus({ type: "error", message: data.error || "Submission failed" });
            }


        } catch (err) {
            console.error("Error submitting form:", err);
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
                    <div className="bg-blue-500 text-white p-4">
                        <h3 className="text-lg font-semibold">Aadhaar Verification With OTP</h3>
                    </div>

                    <form className="p-6" onSubmit={handleSubmit}>
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {fields.step1.map((field, index) => (
                                    <div key={index} className="flex flex-col">
                                        <label className="mb-2 font-semibold text-gray-700 text-sm">
                                            {index + 1}. {field.label}
                                        </label>

                                        {field.type === "select" ? (
                                            <select
                                                name={field.name}
                                                required={field.required}
                                                value={formData[field.name] || ""}
                                                onChange={handleChange}
                                                className="border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            >
                                                <option value="">Select...</option>
                                                {field.options?.map((opt, i) => (
                                                    <option key={i} value={opt}>
                                                        {opt}
                                                    </option>
                                                ))}
                                            </select>
                                        ) : (
                                            <input
                                                type={field.type}
                                                name={field.name}
                                                maxLength={field.maxlength || ""}
                                                required={field.required}
                                                // pattern={field.pattern || ""}
                                                value={formData[field.name] || ""}
                                                onChange={handleChange}
                                                placeholder={
                                                    field.name === "aadhaarNumber"
                                                        ? "Your Aadhaar No"
                                                        : field.name === "entrepreneurName"
                                                            ? "Name as per Aadhaar"
                                                            : ""
                                                }
                                                className="border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            />
                                        )}
                                    </div>
                                ))}
                            </div>

                            {/* Info points */}
                            <div className="mt-6 space-y-3 text-sm text-gray-700">
                                <ul className="space-y-2">
                                    <li className="flex items-start">
                                        <span className="w-2 h-2 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                        <span>Aadhaar number shall be required for Udyam Registration.</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="w-2 h-2 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                        <span>The Aadhaar number shall be of the proprietor in the case of a proprietorship firm...</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Consent Checkbox */}
                            <div className="mt-6">
                                <label className="flex items-start space-x-3">
                                    <input
                                        type="checkbox"
                                        required
                                        className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                    />
                                    <span className="text-sm text-gray-700">
                                        I, the holder of the above Aadhaar, hereby give my consent...
                                    </span>
                                </label>
                            </div>

                            {/* Submit Button */}
                            <div className="mt-8">
                                <button
                                    type="submit"
                                    className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded font-semibold transition-colors duration-200"
                                >
                                    Validate & Generate OTP
                                </button>
                            </div>

                            {/* Status Message */}
                            {status.message && (
                                <div
                                    className={`mt-4 p-3 rounded ${status.type === "success"
                                        ? "bg-green-100 text-green-800"
                                        : "bg-red-100 text-red-800"
                                        }`}
                                >
                                    {status.message}
                                </div>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Step1Form;
