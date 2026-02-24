"use client";

import { useState } from "react";
import type { ImageFile } from "@/lib/files";

export type { ImageFile };

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

const TAG_COLORS: Record<string, string> = {
  nature: "bg-green-900 text-green-300",
  landscape: "bg-sky-900 text-sky-300",
  travel: "bg-orange-900 text-orange-300",
  architecture: "bg-violet-900 text-violet-300",
  portrait: "bg-pink-900 text-pink-300",
  abstract: "bg-yellow-900 text-yellow-300",
  urban: "bg-slate-700 text-slate-300",
  wildlife: "bg-emerald-900 text-emerald-300",
};

export default function FileCard({ file }: { file: ImageFile }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="group bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-indigo-500 transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/10 flex flex-col">
      {/* Image */}
      <div className="relative aspect-[4/3] bg-gray-800 overflow-hidden">
        {imgError ? (
          <div className="absolute inset-0 flex items-center justify-center text-gray-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-12 h-12"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        ) : (
          <img
            src={file.url}
            alt={file.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={() => setImgError(true)}
          />
        )}
        <span
          className={`absolute top-2 left-2 text-xs font-medium px-2 py-0.5 rounded-full ${TAG_COLORS[file.tag] ?? "bg-gray-700 text-gray-300"}`}
        >
          {file.tag}
        </span>
        <span className="absolute top-2 right-2 text-xs font-mono bg-black/60 text-gray-300 px-1.5 py-0.5 rounded">
          #{file.id}
        </span>
      </div>

      {/* Info */}
      <div className="p-3 flex flex-col gap-1 flex-1">
        <p className="text-sm font-medium text-gray-100 truncate" title={file.name}>
          {file.name}
        </p>
        <div className="flex items-center justify-between mt-auto pt-2">
          <span className="text-xs text-gray-500">{formatBytes(file.size)}</span>
          <span className="text-xs text-gray-500">
            {file.width}×{file.height}
          </span>
          <span className="text-xs text-gray-500">{formatDate(file.uploadedAt)}</span>
        </div>
      </div>
    </div>
  );
}
