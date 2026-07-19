import { useState } from "react";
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
    case "cpp":
      return "cpp";
    case "c":
      return "c";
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
  handleUploadZip,
  zipUploading,
}) {
  const [activeTab, setActiveTab] = useState("paste"); // "paste" or "zip"
  const [zipFile, setZipFile] = useState(null);

  const onZipChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setZipFile(e.target.files[0]);
    }
  };

  const onZipSubmit = async (e) => {
    e.preventDefault();
    if (!zipFile) {
      alert("Please select a ZIP file first.");
      return;
    }
    const success = await handleUploadZip(zipFile);
    if (success) {
      setZipFile(null);
      // Reset input element
      const fileInput = document.getElementById("zipFileInput");
      if (fileInput) fileInput.value = "";
    }
  };

  return (
    <div className="card shadow mb-4">
      <div className="card-header bg-dark text-white p-0">
        <ul className="nav nav-tabs card-header-tabs m-0">
          <li className="nav-item">
            <button
              className={`nav-link text-white rounded-0 px-4 py-3 ${
                activeTab === "paste" ? "active bg-light text-dark fw-bold" : "bg-dark"
              }`}
              onClick={() => setActiveTab("paste")}
              type="button"
            >
              💻 Paste Source Code
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link text-white rounded-0 px-4 py-3 ${
                activeTab === "zip" ? "active bg-light text-dark fw-bold" : "bg-dark"
              }`}
              onClick={() => setActiveTab("zip")}
              type="button"
            >
              📦 Upload ZIP Project
            </button>
          </li>
        </ul>
      </div>

      <div className="card-body">
        {/* Project Selection (Common to both tabs) */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Select Project</label>
          <select
            className="form-select"
            value={selectedProject}
            onChange={(e) => setSelectedProject(e.target.value)}
            required
          >
            <option value="">-- Choose Project --</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.projectName} ({project.programmingLanguage})
              </option>
            ))}
          </select>
        </div>

        {/* Tab 1: Paste Source Code */}
        {activeTab === "paste" && (
          <form onSubmit={handleUpload}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">File Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="fileName"
                  value={codeFile.fileName}
                  onChange={handleChange}
                  placeholder="e.g. MyService.java"
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">Programming Language</label>
                <select
                  className="form-select"
                  name="programmingLanguage"
                  value={codeFile.programmingLanguage}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Select Language --</option>
                  <option>Java</option>
                  <option>Python</option>
                  <option>JavaScript</option>
                  <option>C++</option>
                </select>
              </div>
            </div>

            {/* Monaco Code Editor */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Source Code Editor</label>
              <div style={{ border: "1px solid #ced4da", borderRadius: "6px", overflow: "hidden" }}>
                <Editor
                  height="400px"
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
                    minimap: { enabled: true },
                    automaticLayout: true,
                    fontSize: 14,
                    wordWrap: "on",
                    scrollBeyondLastLine: false,
                    formatOnPaste: true,
                    autoClosingBrackets: "always",
                  }}
                />
              </div>
            </div>

            <div className="d-flex justify-content-end">
              <button className="btn btn-primary px-4" type="submit">
                💾 Save & Upload File
              </button>
            </div>
          </form>
        )}

        {/* Tab 2: Upload ZIP */}
        {activeTab === "zip" && (
          <form onSubmit={onZipSubmit}>
            <div className="border border-dashed p-5 text-center rounded bg-light mb-4">
              <div style={{ fontSize: "50px" }}>📦</div>
              <h5 className="mt-3">Select your Project ZIP file</h5>
              <p className="text-muted small mb-4">
                Upload a `.zip` archive containing your source code. The system will extract, index, and compile files under the selected project.
              </p>

              <div className="d-inline-block" style={{ maxWidth: "400px" }}>
                <input
                  type="file"
                  id="zipFileInput"
                  className="form-control"
                  accept=".zip"
                  onChange={onZipChange}
                  required
                />
              </div>
            </div>

            {zipFile && (
              <div className="alert alert-info d-flex justify-content-between align-items-center">
                <span>
                  Selected: <strong>{zipFile.name}</strong> ({(zipFile.size / 1024 / 1024).toFixed(2)} MB)
                </span>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => {
                    setZipFile(null);
                    const fileInput = document.getElementById("zipFileInput");
                    if (fileInput) fileInput.value = "";
                  }}
                ></button>
              </div>
            )}

            <div className="d-flex justify-content-end">
              <button
                className="btn btn-success px-4"
                type="submit"
                disabled={zipUploading || !zipFile}
              >
                {zipUploading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    Uploading & Parsing ZIP...
                  </>
                ) : (
                  "📤 Upload & Extract Project"
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default UploadForm;