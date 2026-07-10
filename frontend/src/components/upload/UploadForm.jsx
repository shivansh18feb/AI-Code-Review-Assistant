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

          <div className="mb-3">
            <label className="form-label">
              Select Project
            </label>

            <select
              className="form-select"
              value={selectedProject}
              onChange={(e) =>
                setSelectedProject(e.target.value)
              }
              required
            >
              <option value="">
                Select Project
              </option>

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
              <option value="">
                Select Language
              </option>

              <option>Java</option>
              <option>Python</option>
              <option>JavaScript</option>
              <option>C++</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">
              Source Code
            </label>

            <textarea
              rows="12"
              className="form-control"
              name="content"
              value={codeFile.content}
              onChange={handleChange}
              placeholder="Paste your source code here..."
              required
            />
          </div>

          <button
            className="btn btn-primary"
            type="submit"
          >
            Upload Code
          </button>

        </form>

      </div>
    </div>
  );
}

export default UploadForm;