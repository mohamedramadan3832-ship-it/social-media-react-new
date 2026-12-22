/* eslint-disable @typescript-eslint/no-unused-vars */

import { useState, type ChangeEvent, type FormEvent } from "react"
import { postsService } from "../services/postServices"

export default function CreatPost({
  getPosts
}: {
  getPosts: () => Promise<void>
}) {
  const [showForm, setShowForm] = useState<boolean>(false)
  const [caption, setCaption] = useState<string>("")
  const [imgPreview, setImgPreview] = useState<string | null>(null)
  const [imgFile, setImgFile] = useState<File | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  function handleImageChange(e: ChangeEvent<HTMLInputElement>): void {
    const file: File | undefined = e.currentTarget.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      return;
    }
    setImgFile(file);
    setImgPreview(URL.createObjectURL(file));
  }

  function removeImg(): void {
    setImgPreview(null);
    setImgFile(null);
  }

  async function handlePosting(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true)
    try {
      await postsService.createPots(caption, imgFile);
      setCaption("");
      setImgFile(null);
      setImgPreview(null);
      setShowForm(false);
      await getPosts();
    } finally {
      setIsLoading(false);
    }
  }



  return (


    <div className="w-full max-w-2xl mx-auto bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">

      {showForm ? (
        <form onSubmit={handlePosting} className="p-5 space-y-5">

          {/* Header */}
          <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
            <div className="w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
              U
            </div>

            <div>
              <h3 className="font-semibold text-gray-800">
                Create a post
              </h3>
              <p className="text-xs text-gray-400">
                Share something with your community
              </p>
            </div>
          </div>

          {/* Caption */}
          <textarea
            aria-label="Post caption"
            placeholder="What's on your mind?"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className="w-full min-h-32 resize-none outline-none text-gray-700 text-base placeholder:text-gray-400 bg-transparent p-2"
          />

          {/* Image Preview */}
          {imgPreview && (
            <div className="relative group rounded-xl overflow-hidden border border-gray-200">
              <img
                src={imgPreview}
                alt="Preview"
                className="w-full max-h-80 object-cover"
              />

              <button
                onClick={removeImg}
                type="button"
                aria-label="Remove image"
                className="absolute top-3 right-3 bg-black/60 text-white rounded-full p-2 hover:bg-red-500 transition"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          )}

          {/* Divider */}
          <div className="border-t border-gray-100" />

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3">

            {/* Upload Image */}
            <label
              htmlFor="fileInput"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-50 text-green-600 hover:bg-green-100 cursor-pointer transition font-medium text-sm"
            >
              <input
                onChange={handleImageChange}
                type="file"
                accept="image/*"
                className="hidden"
                id="fileInput"
              />

              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4-4a3 3 0 014 0l4 4m-2-2l2-2a3 3 0 014 0l1 1M4 6h16v14H4z"
                />
              </svg>

              Add Photo
            </label>

            {/* Submit Buttons */}
            <div className="flex items-center gap-2">

              <button
                onClick={() => setShowForm(false)}
                type="button"
                className="px-4 py-2.5 text-gray-500 hover:bg-gray-100 rounded-xl transition text-sm font-medium"
              >
                Cancel
              </button>

              <button
                disabled={isLoading}
                type="submit"
                className="px-7 py-2.5 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg
                      className="animate-spin w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25" cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Posting...
                  </span>
                ) : (
                  "Post"
                )}
              </button>

            </div>
          </div>
        </form>
      ) : (

        /* Open Form */
        <button
          onClick={() => setShowForm(true)}
          className="w-full p-5 flex items-center gap-3 text-left hover:bg-gray-50 transition"
        >
          <div className="w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
            U
          </div>

          <div className="flex-1 bg-gray-100 hover:bg-gray-200 rounded-full px-5 py-3 text-gray-500 text-sm transition">
            What's on your mind? Share a post...
          </div>

          <div className="hidden sm:flex text-green-500">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4-4a3 3 0 014 0l4 4m-2-2l2-2a3 3 0 014 0l1 1M4 6h16v14H4z"
              />
            </svg>
          </div>
        </button>
      )}

    </div>
  )
}
