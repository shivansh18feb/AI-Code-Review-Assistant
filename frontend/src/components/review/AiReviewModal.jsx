import { useRef } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import ReactMarkdown from "react-markdown";
import html2pdf from "html2pdf.js";

function AiReviewModal({ show, handleClose, review }) {

  const reviewRef = useRef(null);

  const downloadPdf = () => {

    if (!review) return;

    const options = {
      margin: 10,
      filename: `AI_Review_${review.id}.pdf`,
      image: {
        type: "jpeg",
        quality: 1,
      },
      html2canvas: {
        scale: 2,
        useCORS: true,
      },
      jsPDF: {
        unit: "mm",
        format: "a4",
        orientation: "portrait",
      },
      pagebreak: {
        mode: ["avoid-all", "css", "legacy"],
      },
    };

    html2pdf().set(options).from(reviewRef.current).save();
  };

  return (
    <Modal
      show={show}
      onHide={handleClose}
      size="xl"
      centered
      scrollable
    >
      <Modal.Header closeButton>
        <Modal.Title>AI Code Review</Modal.Title>
      </Modal.Header>

      <Modal.Body>

        {!review ? (

          <div className="text-center">
            No AI Review Available.
          </div>

        ) : (

          <div ref={reviewRef} className="p-3 bg-white">

            <h2 className="text-center mb-4">
              AI Code Review Report
            </h2>

            <div className="row mb-4">

              <div className="col-md-4">
                <strong>Review ID</strong>
                <br />
                {review.id}
              </div>

              <div className="col-md-4">
                <strong>Status</strong>
                <br />

                <span className="badge bg-success">
                  {review.status}
                </span>

              </div>

              <div className="col-md-4">
                <strong>Reviewed At</strong>
                <br />
                {new Date(review.reviewedAt).toLocaleString()}
              </div>

            </div>

            <hr />

            <ReactMarkdown>

              {review.review}

            </ReactMarkdown>

          </div>

        )}

      </Modal.Body>

      <Modal.Footer>

        <Button
          variant="danger"
          onClick={downloadPdf}
          disabled={!review}
        >
          📄 Download PDF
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

export default AiReviewModal;