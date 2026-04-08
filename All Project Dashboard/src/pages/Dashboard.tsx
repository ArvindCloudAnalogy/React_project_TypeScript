import { useState } from "react";
import Navbar from "../component/Navbar";

const Dashboard = () => {
  const [projectUrl, setProjectUrl] = useState("http://localhost:5174");

  return (
    <div className="h-screen flex flex-col">
      <Navbar />

      <div className="flex flex-1 overflow-hidden">
     
        <div className="w-64 bg-gray-900 text-white p-5">
          <h2 className="text-lg font-bold mb-6">All Projects</h2>

          <ul className="space-y-3 list-disc font-semibold  pl-5">
            <li>
              <button
                onClick={() => setProjectUrl("http://localhost:5174")}
                className="w-full text-left p-2 rounded hover:bg-gray-700  hover:scale-[99%]"
              >
                Weather App (5174)
              </button>
            </li>

            <li>
              <button
                onClick={() => setProjectUrl("http://localhost:5175")}
                className="w-full text-left p-2 rounded hover:bg-gray-700 hover:scale-[99%]"
              >
                Upload file (5175)
              </button>
            </li>

            <li className="">
              <button
                onClick={() => setProjectUrl("http://localhost:5176")}
                className="w-full text-left p-2 rounded hover:bg-gray-700 hover:scale-[99%]"
              >
                Todo App (5176)
              </button>
            </li>
            <li className="">
              <button
                onClick={() => setProjectUrl("http://localhost:5177")}
                className="w-full text-left p-2 rounded hover:bg-gray-700 hover:scale-[99%]"
              >
                EMS (5177)
              </button>
            </li>
          </ul>
        </div>

      
        <div className="flex-1">
          <iframe
            src={projectUrl}
            title="project"
            className="w-full h-full border-none"
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;