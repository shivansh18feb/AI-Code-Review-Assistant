import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";

function ViewCodeModal({ show, handleClose, file }) {
  return (
    <Modal
      show={show}
      onHide={handleClose}
      size="xl"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title>
          {file?.fileName}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>

        <div className="mb-3">
          <strong>Programming Language :</strong>{" "}
          {file?.programmingLanguage}
        </div>

        <pre
          style={{
            background: "#1e1e1e",
            color: "#ffffff",
            padding: "20px",
            borderRadius: "8px",
            maxHeight: "500px",
            overflowY: "auto",
            whiteSpace: "pre-wrap",
            fontFamily: "Consolas, monospace",
            fontSize: "15px",
          }}
        >
          {file?.content}
        </pre>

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