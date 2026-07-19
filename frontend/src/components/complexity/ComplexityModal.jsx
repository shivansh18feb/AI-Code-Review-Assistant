import { Modal, Button, Table } from "react-bootstrap";

function ComplexityModal({ show, onHide, complexity }) {

  if (!complexity) return null;

  return (
    <Modal
      show={show}
      onHide={onHide}
      size="lg"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title>Complexity Analysis</Modal.Title>
      </Modal.Header>

      <Modal.Body>

        <Table bordered hover responsive>

          <tbody>

            <tr>
              <th>Lines of Code</th>
              <td>{complexity.linesOfCode}</td>
            </tr>

            <tr>
              <th>Number of Classes</th>
              <td>{complexity.numberOfClasses}</td>
            </tr>

            <tr>
              <th>Number of Methods</th>
              <td>{complexity.numberOfMethods}</td>
            </tr>

            <tr>
              <th>Average Method Length</th>
              <td>{complexity.averageMethodLength}</td>
            </tr>

            <tr>
              <th>Cyclomatic Complexity</th>
              <td>{complexity.cyclomaticComplexity}</td>
            </tr>

            <tr>
              <th>Maintainability Index</th>
              <td>{complexity.maintainabilityIndex}</td>
            </tr>

          </tbody>

        </Table>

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

export default ComplexityModal;