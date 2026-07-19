function UploadedFilesTable({
  files,
  onView,
  onDelete,
  onReview,
  onRefactor,
  onQualityScore,
  onComplexity,
  onCheckstyle,
  onPmd,
  onSpotBugs,
  onGenerateUnitTests,
  onGenerateDocumentation,
  onCombinedReport,
  reviewingFileId,
  refactoringFileId,
  qualityScoringFileId,
  loadingComplexityFileId,
  loadingCheckstyleFileId,
  loadingPmdFileId,
  loadingSpotBugsFileId,
  generatingUnitTestFileId,
  generatingDocumentationFileId,
  loadingCombinedReportFileId,
}){
  return (
    <div className="card shadow">
      <div className="card-body">

        <h4 className="mb-3">Uploaded Files</h4>

        <table className="table table-bordered table-hover align-middle">

          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>File Name</th>
              <th>Relative Path</th>
              <th>Language</th>
              <th>Uploaded At</th>
              <th width="750">Actions</th>
            </tr>
          </thead>

          <tbody>

            {files.length === 0 ? (

              <tr>
                <td colSpan="6" className="text-center">
                  No Files Uploaded
                </td>
              </tr>

            ) : (

              files.map((file) => (

                <tr key={file.id}>

                  <td>{file.id}</td>

                  <td>{file.fileName}</td>

                  <td className="text-muted"><code>{file.relativePath || file.fileName}</code></td>

                  <td>{file.programmingLanguage}</td>

                  <td>{new Date(file.uploadedAt).toLocaleString()}</td>

                  <td>

                    {/* View */}
                    <button
                      className="btn btn-info btn-sm me-2 mb-1"
                      onClick={() => onView(file)}
                    >
                      View
                    </button>

                    {/* AI Review */}
                    <button
                      className="btn btn-success btn-sm me-2 mb-1"
                      disabled={reviewingFileId === file.id}
                      onClick={() => onReview(file.id)}
                    >
                      {reviewingFileId === file.id ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-1"
                            role="status"
                          ></span>
                          Reviewing...
                        </>
                      ) : (
                        "Review with AI"
                      )}
                    </button>

                    {/* AI Refactor */}
                    <button
                      className="btn btn-warning btn-sm me-2 mb-1"
                      disabled={refactoringFileId === file.id}
                      onClick={() => onRefactor(file.id)}
                    >
                      {refactoringFileId === file.id ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-1"
                            role="status"
                          ></span>
                          Refactoring...
                        </>
                      ) : (
                        "Refactor"
                      )}
                    </button>

                    {/* Quality Score */}
                    <button
                      className="btn btn-primary btn-sm me-2 mb-1"
                      disabled={qualityScoringFileId === file.id}
                      onClick={() => onQualityScore(file.id)}
                    >
                      {qualityScoringFileId === file.id ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-1"
                            role="status"
                          ></span>
                          Scoring...
                        </>
                      ) : (
                        "Quality Score"
                      )}
                    </button>

                    {/* Complexity */}
                    <button
                      className="btn btn-secondary btn-sm me-2 mb-1"
                      disabled={loadingComplexityFileId === file.id}
                      onClick={() => onComplexity(file.id)}
                    >
                      {loadingComplexityFileId === file.id ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-1"
                            role="status"
                          ></span>
                          Analyzing...
                        </>
                      ) : (
                        "Complexity"
                      )}
                    </button>

                    {/* Checkstyle */}
                    <button
                      className="btn btn-dark btn-sm me-2 mb-1"
                      disabled={loadingCheckstyleFileId === file.id}
                      onClick={() => onCheckstyle(file.id)}
                    >
                      {loadingCheckstyleFileId === file.id ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-1"
                            role="status"
                          ></span>
                          Checking...
                        </>
                      ) : (
                        "Checkstyle"
                      )}
                    </button>

                    {/* PMD */}
                    <button
                      className="btn btn-outline-warning btn-sm me-2 mb-1"
                      disabled={loadingPmdFileId === file.id}
                      onClick={() => onPmd(file.id)}
                    >
                      {loadingPmdFileId === file.id ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-1"
                            role="status"
                          ></span>
                          Running PMD...
                        </>
                      ) : (
                        "PMD"
                      )}
                    </button>

                    {/* SpotBugs */}
                    <button
                      className="btn btn-outline-danger btn-sm me-2 mb-1"
                      disabled={loadingSpotBugsFileId === file.id}
                      onClick={() => onSpotBugs(file.id)}
                    >
                      {loadingSpotBugsFileId === file.id ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-1"
                            role="status"
                          ></span>
                          Scanning...
                        </>
                      ) : (
                        "SpotBugs"
                      )}
                    </button>

                    {/* Generate Unit Tests */}
                    <button
                      className="btn btn-secondary btn-sm me-2 mb-1"
                      disabled={generatingUnitTestFileId === file.id}
                      onClick={() => onGenerateUnitTests(file.id)}
                    >
                      {generatingUnitTestFileId === file.id ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-1"
                            role="status"
                          ></span>
                          Generating...
                        </>
                      ) : (
                        "Unit Tests"
                      )}
                    </button>

                    {/* Documentation */}
                    <button
                      className="btn btn-dark btn-sm me-2 mb-1"
                      disabled={generatingDocumentationFileId === file.id}
                      onClick={() => onGenerateDocumentation(file.id)}
                    >
                      {generatingDocumentationFileId === file.id ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-1"
                            role="status"
                          ></span>
                          Generating...
                        </>
                      ) : (
                        "Documentation"
                      )}
                    </button>

                    {/* Combined PDF Report */}
                    <button
                      className="btn btn-primary btn-sm me-2 mb-1"
                      disabled={loadingCombinedReportFileId === file.id}
                      onClick={() => onCombinedReport(file.id)}
                    >
                      {loadingCombinedReportFileId === file.id ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-1"
                            role="status"
                          ></span>
                          Creating PDF...
                        </>
                      ) : (
                        "📄 Combined PDF"
                      )}
                    </button>

                    {/* Delete */}
                    <button
                      className="btn btn-danger btn-sm mb-1"
                      onClick={() => onDelete(file.id)}
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>
    </div>
  );
}

export default UploadedFilesTable;