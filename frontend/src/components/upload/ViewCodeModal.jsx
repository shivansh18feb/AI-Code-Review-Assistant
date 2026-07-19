import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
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

function ViewCodeModal({ show, handleClose, file }) {
  return (
    <Modal
      show={show}
      onHide={handleClose}
      size="xl"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title>{file?.fileName}</Modal.Title>
      </Modal.Header>

      <Modal.Body>

        <div className="row mb-3">
          <div className="col-md-6">
            <strong>Programming Language:</strong>{" "}
            <span className="badge bg-primary ms-2">
              {file?.programmingLanguage}
            </span>
          </div>

          <div className="col-md-6 text-md-end">
            <strong>Read Only View</strong>
          </div>
        </div>

        <div
          style={{
            border: "1px solid #dee2e6",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          <Editor
            height="600px"
            language={getMonacoLanguage(file?.programmingLanguage)}
            theme="vs-dark"
            value={file?.content || ""}
            options={{
              readOnly: true,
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
              bracketPairColorization: {
                enabled: true,
              },
              smoothScrolling: true,
              contextmenu: true,
              renderWhitespace: "selection",
              renderLineHighlight: "all",
              stickyScroll: {
                enabled: true,
              },
            }}
          />
        </div>

      </Modal.Body>

      <Modal.Footer>

        <Button
          variant="secondary"
          onClick={handleClose}
        >
          Close
        </Button>

      </Modal.Footer>
    </Modal>
  );
}

export default ViewCodeModal;