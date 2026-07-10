import Editor from "@monaco-editor/react";

export default function MonacoCodeEditor({
  code,
  language,
  onChange,
  theme = "vs-dark",
}) {
  return (
    <Editor
      height="80vh"
      language={language}
      value={code}
      theme={theme}
      onChange={onChange}
      options={{
        minimap: { enabled: true },
        automaticLayout: true,
        wordWrap: "on",
        fontSize: 15,
        fontLigatures: true,
        scrollBeyondLastLine: false,
        formatOnPaste: true,
        formatOnType: true,
        autoClosingBrackets: "always",
        autoClosingQuotes: "always",
        bracketPairColorization: {
          enabled: true,
        },
        folding: true,
        glyphMargin: true,
        smoothScrolling: true,
        contextmenu: true,
        lineNumbers: "on",
        matchBrackets: "always",
        stickyScroll: {
          enabled: true,
        },
      }}
    />
  );
}