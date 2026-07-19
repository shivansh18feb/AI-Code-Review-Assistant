import { Modal, Button, Table, Badge } from "react-bootstrap";

function PmdModal({ show, handleClose, result }) {
  const issues = result?.issues ?? [];

  const severityVariant = (rule) => {
    if (!rule) return "secondary";
    const r = rule.toLowerCase();
    if (r.includes("error") || r.includes("critical")) return "danger";
    if (r.includes("warn")) return "warning";
    return "info";
  };

  return (
    <Modal show={show} onHide={handleClose} size="xl">
      <Modal.Header closeButton>
        <Modal.Title>🔍 PMD Analysis</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {issues.length === 0 ? (
          <div className="alert alert-success">
            ✅ No PMD issues found — great code!
          </div>
        ) : (
          <>
            <div className="mb-3">
              <span className="badge bg-warning text-dark fs-6">
                {issues.length} issue{issues.length !== 1 ? "s" : ""} found
              </span>
            </div>

            <Table bordered hover responsive>
              <thead className="table-dark">
                <tr>
                  <th>Line</th>
                  <th>Rule</th>
                  <th>Priority</th>
                  <th>Message</th>
                </tr>
              </thead>
              <tbody>
                {issues.map((issue, index) => (
                  <tr key={index}>
                    <td>{issue.line ?? "—"}</td>
                    <td>
                      <Badge bg={severityVariant(issue.rule)}>
                        {issue.rule ?? "—"}
                      </Badge>
                    </td>
                    <td>{issue.priority ?? "—"}</td>
                    <td>{issue.description}</td>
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

export default PmdModal;
