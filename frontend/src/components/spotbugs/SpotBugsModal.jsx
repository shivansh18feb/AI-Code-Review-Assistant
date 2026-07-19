import { Modal, Button, Table, Badge } from "react-bootstrap";

function SpotBugsModal({ show, handleClose, result }) {
  const issues = result?.issues ?? [];

  const categoryVariant = (category) => {
    if (!category) return "secondary";
    const c = category.toUpperCase();
    if (c === "CORRECTNESS" || c === "SECURITY") return "danger";
    if (c === "PERFORMANCE") return "warning";
    if (c === "STYLE") return "info";
    return "secondary";
  };

  return (
    <Modal show={show} onHide={handleClose} size="xl">
      <Modal.Header closeButton>
        <Modal.Title>🐛 SpotBugs Analysis</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {issues.length === 0 ? (
          <div className="alert alert-success">
            ✅ No SpotBugs issues found — your code looks clean!
          </div>
        ) : (
          <>
            <div className="mb-3">
              <span className="badge bg-danger fs-6">
                {issues.length} bug{issues.length !== 1 ? "s" : ""} detected
              </span>
            </div>

            <Table bordered hover responsive>
              <thead className="table-dark">
                <tr>
                  <th>Type</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Message</th>
                </tr>
              </thead>
              <tbody>
                {issues.map((issue, index) => (
                  <tr key={index}>
                    <td>
                      <code>{issue.type ?? "—"}</code>
                    </td>
                    <td>
                      <Badge bg={categoryVariant(issue.category)}>
                        {issue.category ?? "—"}
                      </Badge>
                    </td>
                    <td>{issue.priority ?? "—"}</td>
                    <td>{issue.message ?? issue.type}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </>
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default SpotBugsModal;
