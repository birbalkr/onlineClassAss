import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

const demoData = [
  {
    shortCode: "nrys54",
    originalUrl: "yhtgrrfrdsaytrgefdgtrf",
    click: 3,
  },
  {
    shortCode: "nrys54",
    originalUrl: "yhtgrrfrdsaytrgefdgtrf",
    click: 3,
  },
  {
    shortCode: "nrys54",
    originalUrl: "yhtgrrfrdsaytrgefdgtrf",
    click: 3,
  },
];

function App() {
  const [urls, seturls] = useState(demoData);
  const [inputValue, setInputValue] = useState("");
  const [currentUrl, setCurrentUrl] = useState(null);

  async function fetchUrls() {
    const response = await axios.get("http://localhost:5173/api/url");
    const responseData = response.data;
    seturls(responseData.data.allUrl);
  }

  useEffect(() => {
    fetchUrls();
  }, []);

  return (
    <main className="p-10 flex flex-col gap-4">
      <div className="w-full max-w-4xl p-2"></div>
      <div className="w-full max-w-4xl p-2"></div>
      <div className="w-full max-4xl p-2 flex flex-col gap-2">
        {urls.map((urls) => {
          return (
            <div className="border border-neutral-200 p-2 flex gap-4 justify-evenly">
              <a href={`http://localhost:3000/${urls.shortCode}`}>{urls.shortCode}</a>
              <p className="truncate">{urls.originalUrl}</p>
              <p>{urls.clicks}</p>
              <div className="flex gap-2">
                <button className="p-2 rounded bg-orange-600 text-white cursor-pointer">
                  COPY
                </button>
                <button className="p-2 rounded bg-orange-600 text-white cursor-pointer">
                  DELETE
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}

export default App;
