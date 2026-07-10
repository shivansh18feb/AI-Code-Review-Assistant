function UploadedFilesTable({
  files,
  onView,
  onDelete,
  onReview,
  reviewingFileId,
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
              <th width="320">Actions</th>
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

                    <button
                      className="btn btn-info btn-sm me-2"
                      onClick={() => onView(file)}
                    >
                      View
                    </button>

                    <button
                      className="btn btn-success btn-sm me-2"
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

                    <button
                      className="btn btn-danger btn-sm"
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