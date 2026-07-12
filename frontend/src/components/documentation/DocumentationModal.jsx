import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import ReactMarkdown from "react-markdown";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

function DocumentationModal({
  show,
  handleClose,
  result,
  onCopy,
  onDownload,
}) {

  return (
    <Modal
      show={show}
      onHide={handleClose}
      size="xl"
      centered
      scrollable
    >
      <Modal.Header closeButton>
        <Modal.Title>
          📄 AI Generated Documentation
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>

        {!result ? (

          <div className="text-center py-5">
            <h5>No Documentation Available</h5>
          </div>

        ) : (

          <div className="bg-white p-4 rounded">

            <div className="mb-4">

              <h5>
                Language:{" "}
                <span className="text-primary">
                  {result.programmingLanguage}
                </span>
              </h5>

            </div>

            <hr />

            <ReactMarkdown
              components={{

                h1: ({ children }) => (
                  <h2 className="text-primary mt-4 mb-3">
                    {children}
                  </h2>
                ),

                h2: ({ children }) => (
                  <h3 className="text-success mt-4 mb-3">
                    {children}
                  </h3>
                ),

                h3: ({ children }) => (
                  <h4 className="text-dark mt-3 mb-2">
                    {children}
                  </h4>
                ),

                p: ({ children }) => (
                  <p
                    style={{
                      fontSize: "16px",
                      lineHeight: "1.8",
                    }}
                  >
                    {children}
                  </p>
                ),

                ul: ({ children }) => (
                  <ul className="mb-3">
                    {children}
                  </ul>
                ),

                ol: ({ children }) => (
                  <ol className="mb-3">
                    {children}
                  </ol>
                ),

                li: ({ children }) => (
                  <li
                    style={{
                      marginBottom: "8px",
                    }}
                  >
                    {children}
                  </li>
                ),

                code({ inline, className, children, ...props }) {

                  const match =
                    /language-(\w+)/.exec(className || "");

                  return !inline && match ? (

                    <SyntaxHighlighter
                        style={oneDark}
                        language={match[1]}
                        PreTag="div"
                        wrapLongLines={true}
                        customStyle={{
                            borderRadius: "8px",
                            fontSize: "15px",
                            padding: "20px",
                        }}
                        {...props}
                    >
                      {String(children).replace(/\n$/, "")}
                    </SyntaxHighlighter>

                  ) : (

                    <code
                      className="bg-light p-1 rounded"
                      {...props}
                    >
                      {children}
                    </code>

                  );

                }

              }}
            >
              {result.documentation}
            </ReactMarkdown>

          </div>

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

export default DocumentationModal;