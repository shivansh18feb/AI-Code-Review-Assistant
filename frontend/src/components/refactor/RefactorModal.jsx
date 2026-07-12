import { Modal, Button, Row, Col } from "react-bootstrap";
import Editor from "@monaco-editor/react";

function RefactorModal({
  show,
  onHide,
  loading,
  refactorResult,
  onCopy,
  onDownload,
}) {
  return (
    <Modal
      show={show}
      onHide={onHide}
      size="xl"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title>AI Code Refactoring</Modal.Title>
      </Modal.Header>

      <Modal.Body>

        {loading ? (

          <div className="text-center p-5">

            <div
              className="spinner-border text-primary"
              role="status"
            ></div>

            <p className="mt-3">
              AI is refactoring your code...
            </p>

          </div>

        ) : (

          <>

            <Row className="mb-3">

              <Col>

                <Button
                  variant="primary"
                  className="me-2"
                  onClick={onCopy}
                >
                  Copy Code
                </Button>

                <Button
                  variant="success"
                  onClick={onDownload}
                >
                  Download
                </Button>

              </Col>

            </Row>

            <h5 className="mb-2">
              Refactored Code
            </h5>

            <Editor
              height="400px"
              language="java"
              value={refactorResult?.refactoredCode || ""}
              options={{
                readOnly: true,
                minimap: {
                  enabled: false,
                },
                fontSize: 14,
                wordWrap: "on",
                scrollBeyondLastLine: false,
              }}
            />

            <hr />

            <h5>Summary</h5>

            <p>{refactorResult?.summary}</p>

            <hr />

            <h5>Changes Made</h5>

            <ul>

              {refactorResult?.changesMade?.map((item, index) => (

                <li key={index}>
                  {item}
                </li>

              ))}

            </ul>

            <hr />

            <h5>Best Practices Applied</h5>

            <ul>

              {refactorResult?.bestPractices?.map((item, index) => (

                <li key={index}>
                  {item}
                </li>

              ))}

            </ul>

          </>

        )}

      </Modal.Body>

      <Modal.Footer>

        <Button
          variant="secondary"
          onClick={onHide}
        >
          Close
        </Button>

      </Modal.Footer>

    </Modal>
  );
}

export default RefactorModal;