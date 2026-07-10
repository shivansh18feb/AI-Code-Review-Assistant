import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import CreateProjectModal from "../../components/project/CreateProjectModal";
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from "../../services/projectService";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await getProjects();
      setProjects(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleShowCreate = () => {
    setEditMode(false);
    setSelectedProject(null);
    setShowModal(true);
  };

  const handleShowEdit = (project) => {
    setEditMode(true);
    setSelectedProject(project);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setEditMode(false);
    setSelectedProject(null);
  };

  const handleCreate = async (project) => {
    try {
      if (editMode) {
        await updateProject(selectedProject.id, project);
        toast.success("Project updated successfully!");
      } else {
        await createProject(project);
        toast.success("Project created successfully!");
      }

      await loadProjects();
      handleClose();
    } catch (error) {
      console.error(error);
      alert("Operation failed!");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await deleteProject(id);

      toast.success("Project deleted successfully!");

      await loadProjects();
    } catch (error) {
      console.error(error);
      toast.error("Failed to create project.");
    }
  };

  return (
    <DashboardLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Projects</h2>

        <button
          className="btn btn-primary"
          onClick={handleShowCreate}
        >
          + Create Project
        </button>
      </div>

      <table className="table table-bordered shadow">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Project Name</th>
            <th>Description</th>
            <th>Programming Language</th>
            <th>GitHub URL</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {projects.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center">
                No Projects Found
              </td>
            </tr>
          ) : (
            projects.map((project) => (
              <tr key={project.id}>
                <td>{project.id}</td>

                <td>{project.projectName}</td>

                <td>{project.projectDescription}</td>

                <td>{project.programmingLanguage}</td>

                <td>
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View
                    </a>
                  ) : (
                    "-"
                  )}
                </td>

                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleShowEdit(project)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(project.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <CreateProjectModal
        show={showModal}
        handleClose={handleClose}
        handleCreate={handleCreate}
        editMode={editMode}
        selectedProject={selectedProject}
      />
    </DashboardLayout>
  );
}

export default Projects;