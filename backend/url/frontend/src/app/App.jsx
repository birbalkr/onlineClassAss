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

  console.log(currentUrl);

  async function fetchUrls() {
    const response = await axios.get("http://localhost:5173/api/url");
    const responseData = response.data;
    seturls(responseData.data.allUrl);
  }

  async function createShortUrl() {
    const response = await axios.post("http://localhost:5173/api/url", {
      url: inputValue,
    });

    setCurrentUrl({
      originalUrl: response.data.data.originalUrl,
      shortCode: response.data.data.shortCode,
    });
    fetchUrls();
  }

  async function deleteUrl(id) {
    await axios.delete(`http://localhost:5173/api/url/${id}`);
    fetchUrls();
  }

  useEffect(() => {
    fetchUrls();
  }, []);

  return (
    <main className="p-10 flex flex-col gap-4">
      <div className="w-full max-w-4xl mx-auto p-2 flex flex-col sm:flex-row gap-2">
        <input
          className="border border-neutral-300 rounded-lg w-full p-3 outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition"
          placeholder="Enter your long URL..."
          type="url"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />

        <button
          className="rounded-lg px-6 py-3 bg-orange-600 text-white font-medium hover:bg-orange-700 active:scale-95 transition cursor-pointer"
          onClick={createShortUrl}
        >
          Shorten
        </button>
      </div>

      {/* <div className="w-full max-w-4xl p-2">
        <p className="text-2xl">Current Url</p>
        {currentUrl !== null && (
          <div className="border border-neutral-200 p-2 flex gap-4 justify-evenly">
            <a
              href={`http://localhost:3000/${currentUrl.shortCode}`}
              target="_blank"
              className=" font-bold text-sky-300"
            >
              {currentUrl.shortCode}
            </a>
            <p className="truncate">{currentUrl.originalUrl}</p>
          </div>
        )}
      </div> */}
      <div className="w-full max-w-4xl mx-auto p-3">
        <p className="text-xl font-semibold mb-3">Current URL</p>

        {currentUrl !== null ? (
          <div className="border border-neutral-200 rounded-lg p-3 flex flex-col sm:flex-row sm:items-center gap-3">
            <a
              href={`http://localhost:3000/${currentUrl.shortCode}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-sky-600 hover:underline"
            >
              {currentUrl.shortCode}
            </a>

            <p className="text-sm text-neutral-500 truncate flex-1">
              {currentUrl.originalUrl}
            </p>

            <button
              onClick={() =>
                navigator.clipboard.writeText(
                  `http://localhost:3000/${currentUrl.shortCode}`,
                )
              }
              className="px-3 py-1.5 rounded bg-sky-500 text-white text-sm hover:bg-sky-600"
            >
              Copy
            </button>
          </div>
        ) : (
          <p className="text-sm text-neutral-400">No URL generated yet.</p>
        )}
      </div>

      <div className="w-full max-w-4xl mx-auto p-3 flex flex-col gap-4">
        <h2 className="text-xl font-semibold">All URLs</h2>

        {urls?.length > 0 ? (
          urls.map((url) => (
            <div
              key={url._id}
              className="flex flex-col sm:flex-row sm:items-center gap-3 border border-neutral-200 rounded-lg p-3 hover:bg-neutral-50"
            >
              <a
                href={`http://localhost:3000/${url.shortCode}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-600 font-medium hover:underline"
              >
                {url.shortCode}
              </a>

              <p className="text-sm text-neutral-500 truncate flex-1">
                {url.originalUrl}
              </p>

              <p className="text-sm text-neutral-600">
                Clicks: <span className="font-semibold">{url.clicks}</span>
              </p>

              <div className="flex gap-2">
                <button
                  onClick={() =>
                    navigator.clipboard.writeText(
                      `http://localhost:3000/${url.shortCode}`,
                    )
                  }
                  className="px-3 py-1.5 rounded bg-orange-500 text-white text-sm hover:bg-orange-600"
                >
                  Copy
                </button>

                <button
                  onClick={() => deleteUrl(url._id)}
                  className="px-3 py-1.5 rounded bg-red-500 text-white text-sm hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-neutral-500 text-center py-6">
            No URLs found.
          </p>
        )}
      </div>
    </main>
  );
}

export default App;
