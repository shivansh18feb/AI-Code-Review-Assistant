import { Modal, Button, ProgressBar, Badge } from "react-bootstrap";

function QualityScoreModal({
  show,
  onHide,
  qualityScore,
}) {

  const getVariant = (score) => {

    if (score >= 18) return "success";
    if (score >= 15) return "primary";
    if (score >= 10) return "warning";

    return "danger";
  };

  const verdictColor = () => {

    switch (qualityScore?.verdict) {

      case "Excellent":
        return "success";

      case "Good":
        return "primary";

      case "Needs Improvement":
        return "warning";

      default:
        return "danger";
    }

  };

  return (

    <Modal
      show={show}
      onHide={onHide}
      size="lg"
      centered
    >

      <Modal.Header closeButton>

        <Modal.Title>
          ⭐ Code Quality Score
        </Modal.Title>

      </Modal.Header>

      <Modal.Body>

        <div className="text-center mb-4">

          <h1>

            {qualityScore?.totalScore}/100

          </h1>

          <Badge bg={verdictColor()}>

            {qualityScore?.verdict}

          </Badge>

        </div>

        <h6>Readability</h6>

        <ProgressBar
          now={qualityScore?.readability * 5}
          label={`${qualityScore?.readability}/20`}
          variant={getVariant(qualityScore?.readability)}
          className="mb-3"
        />

        <h6>Maintainability</h6>

        <ProgressBar
          now={qualityScore?.maintainability * 5}
          label={`${qualityScore?.maintainability}/20`}
          variant={getVariant(qualityScore?.maintainability)}
          className="mb-3"
        />

        <h6>Performance</h6>

        <ProgressBar
          now={qualityScore?.performance * 5}
          label={`${qualityScore?.performance}/20`}
          variant={getVariant(qualityScore?.performance)}
          className="mb-3"
        />

        <h6>Security</h6>

        <ProgressBar
          now={qualityScore?.security * 5}
          label={`${qualityScore?.security}/20`}
          variant={getVariant(qualityScore?.security)}
          className="mb-3"
        />

        <h6>Best Practices</h6>

        <ProgressBar
          now={qualityScore?.bestPractices * 5}
          label={`${qualityScore?.bestPractices}/20`}
          variant={getVariant(qualityScore?.bestPractices)}
        />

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

export default QualityScoreModal;