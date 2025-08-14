import React, { useEffect, useState } from "react";
import axios from "axios";

const UdyamData = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/udyam"); // Update URL if needed
        setData(res.data);
      } catch (err) {
        setError("Failed to load data");
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="text-center text-gray-500">Loading...</div>;
  }

  if (error) {
    return <div className="text-center text-red-500">{error}</div>;
  }

  if (!data) {
    return <div className="text-center text-gray-500">No data found</div>;
  }

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Udyam Registration Data</h1>

      {/* Step 1 Data */}
      <div className="mb-6 border rounded-lg p-4 bg-gray-50 shadow">
        <h2 className="text-lg font-semibold mb-2">Step 1</h2>
        <pre className="bg-white p-2 rounded border overflow-x-auto">
          {JSON.stringify(data.step1, null, 2)}
        </pre>
      </div>

      {/* Step 2 Data */}
      <div className="border rounded-lg p-4 bg-gray-50 shadow">
        <h2 className="text-lg font-semibold mb-2">Step 2</h2>
        <pre className="bg-white p-2 rounded border overflow-x-auto">
          {JSON.stringify(data.step2, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export default UdyamData;
