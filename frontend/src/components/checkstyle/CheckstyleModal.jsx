import { Modal, Button, Table } from "react-bootstrap";

function CheckstyleModal({

  show,
  handleClose,
  result,

}) {

  return (

    <Modal
      show={show}
      onHide={handleClose}
      size="xl"
    >

      <Modal.Header closeButton>

        <Modal.Title>

          Checkstyle Analysis

        </Modal.Title>

      </Modal.Header>

      <Modal.Body>

        {!result || result.totalIssues === 0 ? (

          <div className="alert alert-success">

            ✅ No Checkstyle issues found.

          </div>

        ) : (

          <>

            <h5 className="mb-3">

              Total Issues : {result.totalIssues}

            </h5>

            <Table
              bordered
              hover
            >

              <thead className="table-dark">

                <tr>

                  <th>Line</th>

                  <th>Column</th>

                  <th>Severity</th>

                  <th>Message</th>

                </tr>

              </thead>

              <tbody>

                {result.issues.map((issue, index) => (

                  <tr key={index}>

                    <td>{issue.line}</td>

                    <td>{issue.column}</td>

                    <td>{issue.severity}</td>

                    <td>{issue.message}</td>

                  </tr>

                ))}

              </tbody>

            </Table>

          </>

        )}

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

export default CheckstyleModal;