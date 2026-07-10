import Editor from "@monaco-editor/react";

const getMonacoLanguage = (language) => {
  switch (language?.toLowerCase()) {
    case "java":
      return "java";
    case "python":
      return "python";
    case "javascript":
      return "javascript";
    case "c++":
      return "cpp";
    default:
      return "plaintext";
  }
};

function UploadForm({
  projects,
  selectedProject,
  setSelectedProject,
  codeFile,
  handleChange,
  handleUpload,
}) {
  return (
    <div className="card shadow mb-4">
      <div className="card-body">

        <form onSubmit={handleUpload}>

          {/* Project Selection */}
          <div className="mb-3">
            <label className="form-label">
              Select Project
            </label>

            <select
              className="form-select"
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              required
            >
              <option value="">Select Project</option>

              {projects.map((project) => (
                <option
                  key={project.id}
                  value={project.id}
                >
                  {project.projectName}
                </option>
              ))}
            </select>
          </div>

          {/* File Name */}
          <div className="mb-3">
            <label className="form-label">
              File Name
            </label>

            <input
              type="text"
              className="form-control"
              name="fileName"
              value={codeFile.fileName}
              onChange={handleChange}
              placeholder="UserService.java"
              required
            />
          </div>

          {/* Programming Language */}
          <div className="mb-3">
            <label className="form-label">
              Programming Language
            </label>

            <select
              className="form-select"
              name="programmingLanguage"
              value={codeFile.programmingLanguage}
              onChange={handleChange}
              required
            >
              <option value="">Select Language</option>
              <option>Java</option>
              <option>Python</option>
              <option>JavaScript</option>
              <option>C++</option>
            </select>
          </div>

          {/* Monaco Code Editor */}
          <div className="mb-3">
            <label className="form-label">
              Source Code
            </label>

            <div
              style={{
                border: "1px solid #ced4da",
                borderRadius: "6px",
                overflow: "hidden",
              }}
            >
              <Editor
                height="500px"
                language={getMonacoLanguage(codeFile.programmingLanguage)}
                theme="vs-dark"
                value={codeFile.content}
                onChange={(value) =>
                  handleChange({
                    target: {
                      name: "content",
                      value: value || "",
                    },
                  })
                }
                options={{
                  minimap: {
                    enabled: true,
                  },
                  automaticLayout: true,
                  fontSize: 15,
                  fontLigatures: true,
                  wordWrap: "on",
                  scrollBeyondLastLine: false,
                  lineNumbers: "on",
                  folding: true,
                  glyphMargin: true,
                  formatOnPaste: true,
                  formatOnType: true,
                  autoClosingBrackets: "always",
                  autoClosingQuotes: "always",
                  bracketPairColorization: {
                    enabled: true,
                  },
                  matchBrackets: "always",
                  smoothScrolling: true,
                  contextmenu: true,
                  mouseWheelZoom: true,
                  stickyScroll: {
                    enabled: true,
                  },
                  cursorBlinking: "smooth",
                  cursorSmoothCaretAnimation: "on",
                  renderWhitespace: "selection",
                  renderLineHighlight: "all",
                  tabSize: 4,
                  padding: {
                    top: 10,
                  },
                  suggestOnTriggerCharacters: true,
                  quickSuggestions: true,
                  parameterHints: {
                    enabled: true,
                  },
                  acceptSuggestionOnEnter: "on",
                  snippetSuggestions: "inline",
                }}
              />
            </div>
          </div>

          {/* Upload Button */}
          <div className="d-flex justify-content-end">
            <button
              className="btn btn-primary px-4"
              type="submit"
            >
              Upload Code
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

export default UploadForm;