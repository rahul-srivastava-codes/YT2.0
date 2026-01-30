import React from "react";
import Navbar from "./Navbar";
import { UploadCloud } from "lucide-react";

function Uploadvideo() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="flex items-center justify-center py-12">
        <div className="w-full max-w-xl bg-white rounded-xl shadow-lg p-8">
          {/* Heading */}
          <h1 className="text-2xl font-semibold text-gray-800 text-center">
            Upload a video
          </h1>
          <p className="text-sm text-gray-500 text-center mt-1">
            Select a video file to upload
          </p>

          {/* Upload box */}
          <div className="mt-8">
            <label
              htmlFor="video-upload"
              className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 transition bg-gray-50"
            >
              <UploadCloud className="w-12 h-12 text-gray-400" />
              <p className="mt-4 text-sm text-gray-600">
                Drag & drop your video here
              </p>
              <p className="text-xs text-gray-400 mt-1">
                MP4, WebM, or MOV (max 1GB)
              </p>

              <span className="mt-4 px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-md">
                Select file
              </span>

              <input
                id="video-upload"
                type="file"
                accept="video/*"
                className="hidden"
              />
            </label>
          </div>

          {/* Action buttons */}
          <div className="mt-8 flex justify-end gap-3">
            <button className="px-5 py-2 rounded-md text-sm bg-gray-200 text-gray-700 hover:bg-gray-300">
              Cancel
            </button>
            <button className="px-5 py-2 rounded-md text-sm bg-blue-600 text-white hover:bg-blue-700">
              Upload
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Uploadvideo;
