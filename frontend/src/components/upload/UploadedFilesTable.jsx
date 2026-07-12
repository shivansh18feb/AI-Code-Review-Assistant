function UploadedFilesTable({
  files,
  onView,
  onDelete,
  onReview,
  onRefactor,
  onQualityScore,
  onGenerateUnitTests,
  onGenerateDocumentation,
  reviewingFileId,
  refactoringFileId,
  qualityScoringFileId,
  generatingUnitTestFileId,
  generatingDocumentationFileId,
}) {
  return (
    <div className="card shadow">
      <div className="card-body">

        <h4 className="mb-3">Uploaded Files</h4>

        <table className="table table-bordered table-hover align-middle">

          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>File Name</th>
              <th>Language</th>
              <th>Uploaded At</th>
              <th width="750">Actions</th>
            </tr>
          </thead>

          <tbody>

            {files.length === 0 ? (

              <tr>
                <td colSpan="5" className="text-center">
                  No Files Uploaded
                </td>
              </tr>

            ) : (

              files.map((file) => (

                <tr key={file.id}>

                  <td>{file.id}</td>

                  <td>{file.fileName}</td>

                  <td>{file.programmingLanguage}</td>

                  <td>{file.uploadedAt}</td>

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