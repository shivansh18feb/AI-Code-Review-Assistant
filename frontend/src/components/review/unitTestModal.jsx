import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Editor from "@monaco-editor/react";

function UnitTestModal({
  show,
  handleClose,
  result,
  onCopy,
  onDownload,
}) {

  const getLanguage = () => {

    if (!result?.programmingLanguage) return "java";

    switch (result.programmingLanguage.toLowerCase()) {

      case "java":
        return "java";

      case "python":
        return "python";

      case "javascript":
        return "javascript";

      default:
        return "plaintext";
    }
  };

  return (
    <Modal
      show={show}
      onHide={handleClose}
      size="xl"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title>
          🧪 AI Generated Unit Tests
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>

        {!result ? (

          <div className="text-center py-5">
            <h5>No Unit Tests Available</h5>
          </div>

        ) : (

          <>
            <div className="mb-3">

              <strong>Language:</strong>{" "}
              {result.programmingLanguage}

            </div>

            <Editor
              height="600px"
              language={getLanguage()}
              value={result.unitTests}
              theme="vs-dark"
              options={{
                readOnly: true,
                minimap: {
                  enabled: false,
                },
                fontSize: 14,
                wordWrap: "on",
                scrollBeyondLastLine: false,
                automaticLayout: true,
              }}
            />
          </>

        )}

      </Modal.Body>

      <Modal.Footer>

        <Button
          variant="primary"
          onClick={onCopy}
          disabled={!result}
        >
          📋 Copy
        </Button>

        <Button
          variant="success"
          onClick={onDownload}
          disabled={!result}
        >
          ⬇ Download
        </Button>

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

export default UnitTestModal;