import { useEffect, useState } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

function CreateProjectModal({
  show,
  handleClose,
  handleCreate,
  editMode = false,
  selectedProject = null,
}) {
  const [project, setProject] = useState({
    projectName: "",
    projectDescription: "",
    programmingLanguage: "",
    githubUrl: "",
  });

  useEffect(() => {
    if (editMode && selectedProject) {
      setProject({
        projectName: selectedProject.projectName || "",
        projectDescription: selectedProject.projectDescription || "",
        programmingLanguage: selectedProject.programmingLanguage || "",
        githubUrl: selectedProject.githubUrl || "",
      });
    } else {
      setProject({
        projectName: "",
        projectDescription: "",
        programmingLanguage: "",
        githubUrl: "",
      });
    }
  }, [editMode, selectedProject, show]);

  const handleChange = (e) => {
    setProject({
      ...project,
      [e.target.name]: e.target.value,
    });
  };

  const submitProject = async (e) => {
    e.preventDefault();

    await handleCreate(project);

    if (!editMode) {
      setProject({
        projectName: "",
        projectDescription: "",
        programmingLanguage: "",
        githubUrl: "",
      });
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Form onSubmit={submitProject}>
        <Modal.Header closeButton>
          <Modal.Title>
            {editMode ? "Edit Project" : "Create Project"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Project Name</Form.Label>

            <Form.Control
              type="text"
              name="projectName"
              value={project.projectName}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>

            <Form.Control
              as="textarea"
              rows={3}
              name="projectDescription"
              value={project.projectDescription}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Programming Language</Form.Label>

            <Form.Select
              name="programmingLanguage"
              value={project.programmingLanguage}
              onChange={handleChange}
              required
            >
              <option value="">Select Language</option>
              <option value="Java">Java</option>
              <option value="Python">Python</option>
              <option value="C++">C++</option>
              <option value="JavaScript">JavaScript</option>
            </Form.Select>
          </Form.Group>

          <Form.Group>
            <Form.Label>GitHub URL</Form.Label>

            <Form.Control
              type="text"
              name="githubUrl"
              value={project.githubUrl}
              onChange={handleChange}
            />
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={handleClose}
          >
            Cancel
          </Button>

          <Button
            variant="primary"
            type="submit"
          >
            {editMode ? "Update Project" : "Create Project"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

export default CreateProjectModal;