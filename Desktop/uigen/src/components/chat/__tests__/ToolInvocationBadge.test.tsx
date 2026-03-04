import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ToolInvocationBadge, getToolLabel } from "../ToolInvocationBadge";

afterEach(() => {
  cleanup();
});

// --- getToolLabel unit tests ---

test("getToolLabel: str_replace_editor create in progress", () => {
  expect(
    getToolLabel("str_replace_editor", { command: "create", path: "src/Button.tsx" }, false)
  ).toBe("Creating Button.tsx");
});

test("getToolLabel: str_replace_editor create done", () => {
  expect(
    getToolLabel("str_replace_editor", { command: "create", path: "src/Button.tsx" }, true)
  ).toBe("Created Button.tsx");
});

test("getToolLabel: str_replace_editor str_replace in progress", () => {
  expect(
    getToolLabel("str_replace_editor", { command: "str_replace", path: "src/App.tsx" }, false)
  ).toBe("Editing App.tsx");
});

test("getToolLabel: str_replace_editor str_replace done", () => {
  expect(
    getToolLabel("str_replace_editor", { command: "str_replace", path: "src/App.tsx" }, true)
  ).toBe("Edited App.tsx");
});

test("getToolLabel: str_replace_editor insert done", () => {
  expect(
    getToolLabel("str_replace_editor", { command: "insert", path: "src/index.ts" }, true)
  ).toBe("Edited index.ts");
});

test("getToolLabel: str_replace_editor view done", () => {
  expect(
    getToolLabel("str_replace_editor", { command: "view", path: "src/utils.ts" }, true)
  ).toBe("Read utils.ts");
});

test("getToolLabel: str_replace_editor view in progress", () => {
  expect(
    getToolLabel("str_replace_editor", { command: "view", path: "src/utils.ts" }, false)
  ).toBe("Reading utils.ts");
});

test("getToolLabel: file_manager rename in progress", () => {
  expect(
    getToolLabel(
      "file_manager",
      { command: "rename", path: "src/Old.tsx", new_path: "src/New.tsx" },
      false
    )
  ).toBe("Renaming Old.tsx");
});

test("getToolLabel: file_manager rename done", () => {
  expect(
    getToolLabel(
      "file_manager",
      { command: "rename", path: "src/Old.tsx", new_path: "src/New.tsx" },
      true
    )
  ).toBe("Renamed Old.tsx to New.tsx");
});

test("getToolLabel: file_manager delete in progress", () => {
  expect(
    getToolLabel("file_manager", { command: "delete", path: "src/Unused.tsx" }, false)
  ).toBe("Deleting Unused.tsx");
});

test("getToolLabel: file_manager delete done", () => {
  expect(
    getToolLabel("file_manager", { command: "delete", path: "src/Unused.tsx" }, true)
  ).toBe("Deleted Unused.tsx");
});

test("getToolLabel: falls back to filename 'file' when path is missing", () => {
  expect(getToolLabel("str_replace_editor", { command: "create" }, false)).toBe(
    "Creating file"
  );
});

test("getToolLabel: unknown tool returns Working...", () => {
  expect(getToolLabel("unknown_tool", {}, false)).toBe("Working...");
});

test("getToolLabel: unknown tool done returns Done", () => {
  expect(getToolLabel("unknown_tool", {}, true)).toBe("Done");
});

// --- ToolInvocationBadge component tests ---

test("ToolInvocationBadge shows label and spinner when in progress", () => {
  render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      args={{ command: "create", path: "src/Card.tsx" }}
      isDone={false}
    />
  );
  expect(screen.getByText("Creating Card.tsx")).toBeDefined();
  // Spinner should be present (has animate-spin class)
  const spinner = document.querySelector(".animate-spin");
  expect(spinner).not.toBeNull();
});

test("ToolInvocationBadge shows label and green dot when done", () => {
  render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      args={{ command: "create", path: "src/Card.tsx" }}
      isDone={true}
    />
  );
  expect(screen.getByText("Created Card.tsx")).toBeDefined();
  // No spinner when done
  expect(document.querySelector(".animate-spin")).toBeNull();
  // Green dot present
  expect(document.querySelector(".bg-emerald-500")).not.toBeNull();
});

test("ToolInvocationBadge: file_manager delete done", () => {
  render(
    <ToolInvocationBadge
      toolName="file_manager"
      args={{ command: "delete", path: "src/OldComponent.tsx" }}
      isDone={true}
    />
  );
  expect(screen.getByText("Deleted OldComponent.tsx")).toBeDefined();
});

test("ToolInvocationBadge: nested path extracts only filename", () => {
  render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      args={{ command: "str_replace", path: "src/components/ui/Button.tsx" }}
      isDone={false}
    />
  );
  expect(screen.getByText("Editing Button.tsx")).toBeDefined();
});
