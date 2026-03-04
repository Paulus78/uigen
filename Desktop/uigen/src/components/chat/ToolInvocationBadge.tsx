"use client";

import { Loader2 } from "lucide-react";

interface ToolInvocationBadgeProps {
  toolName: string;
  args: Record<string, unknown>;
  isDone: boolean;
}

function getFilename(path: unknown): string {
  if (typeof path !== "string" || !path) return "file";
  return path.split("/").filter(Boolean).pop() ?? "file";
}

export function getToolLabel(
  toolName: string,
  args: Record<string, unknown>,
  isDone: boolean
): string {
  if (toolName === "str_replace_editor") {
    const command = typeof args.command === "string" ? args.command : "";
    const filename = getFilename(args.path);

    switch (command) {
      case "create":
        return isDone ? `Created ${filename}` : `Creating ${filename}`;
      case "view":
        return isDone ? `Read ${filename}` : `Reading ${filename}`;
      default: // str_replace, insert
        return isDone ? `Edited ${filename}` : `Editing ${filename}`;
    }
  }

  if (toolName === "file_manager") {
    const command = typeof args.command === "string" ? args.command : "";
    const filename = getFilename(args.path);

    if (command === "rename") {
      const newFilename = getFilename(args.new_path);
      return isDone
        ? `Renamed ${filename} to ${newFilename}`
        : `Renaming ${filename}`;
    }
    if (command === "delete") {
      return isDone ? `Deleted ${filename}` : `Deleting ${filename}`;
    }
  }

  return isDone ? "Done" : "Working...";
}

export function ToolInvocationBadge({
  toolName,
  args,
  isDone,
}: ToolInvocationBadgeProps) {
  const label = getToolLabel(toolName, args, isDone);

  return (
    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs border border-neutral-200">
      {isDone ? (
        <div className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
      ) : (
        <Loader2 className="w-3 h-3 animate-spin text-blue-600 shrink-0" />
      )}
      <span className="text-neutral-700">{label}</span>
    </div>
  );
}
