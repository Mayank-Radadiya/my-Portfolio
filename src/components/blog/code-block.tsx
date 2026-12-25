"use client";

import React, { useState } from "react";
import { Copy, Check } from "lucide-react";
import toast from "react-hot-toast";

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

export function CodeBlock({ code, language, filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success("Copied to clipboard!", {
        duration: 2000,
        position: "bottom-right",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy code");
    }
  };

  return (
    <div className="relative border-2 border-[#3c3f59] bg-[#13141c] shadow-[inset_2px_2px_0_rgba(255,255,255,0.08),0_3px_0_rgba(0,0,0,0.45)] overflow-hidden my-4 group">
      {(filename || language) && (
        <div className="flex items-center justify-between px-4 py-2 border-b-2 border-[#2a2d40] bg-[#0e0f16] text-xs text-white/65 font-silkscreen">
          <span className="flex items-center gap-2">
            <span className="size-2.5 bg-rose-400 inline-block" />
            <span className="size-2.5 bg-campfire-300 inline-block" />
            <span className="size-2.5 bg-emeraldmc-400 inline-block" />
            <span className="ml-2 text-[10px] tracking-wide">{filename || language}</span>
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="mc-btn mc-btn-stone flex items-center gap-1.5 px-2 py-0.5 text-[9px] text-foreground cursor-pointer"
            aria-label="Copy code"
          >
            {copied ? (
              <>
                <Check size={12} className="text-emeraldmc-400" />
                <span className="text-emeraldmc-400">Copied</span>
              </>
            ) : (
              <>
                <Copy size={12} />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      )}

      {!filename && !language && (
        <button
          type="button"
          onClick={handleCopy}
          className="mc-btn mc-btn-stone absolute top-3 right-3 p-1.5 text-foreground z-10 cursor-pointer"
          aria-label="Copy code"
        >
          {copied ? (
            <Check size={14} className="text-emeraldmc-400" />
          ) : (
            <Copy size={14} />
          )}
        </button>
      )}

      <pre className="p-4 sm:p-5 font-mono text-xs sm:text-sm text-[#8af7a3] overflow-x-auto leading-relaxed selection:bg-emeraldmc-500/30 selection:text-white">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default CodeBlock;
