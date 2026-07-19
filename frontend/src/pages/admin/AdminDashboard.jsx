import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import DashboardLayout from "../../layouts/DashboardLayout";
import {
  getAdminUsers,
  deleteAdminUser,
  getAdminProjects,
  deleteAdminProject,
} from "../../services/adminService";
import { getFilesByProject, deleteCodeFile } from "../../services/codeFileService";
import { getCombinedAnalysis } from "../../services/analysisService";
import { generateCombinedReportPdf } from "../../utils/reportGenerator";
import ViewCodeModal from "../../components/upload/ViewCodeModal";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [activeTab, setActiveTab] = useState("users"); // 'users' or 'projects'
  const [userSearch, setUserSearch] = useState("");
  const [projectSearch, setProjectSearch] = useState("");

  // Project details view for Admin
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectFiles, setProjectFiles] = useState([]);
  const [loadingFiles, setLoadingFiles] = useState(false);

  // View code modal state
  const [selectedFile, setSelectedFile] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [loadingCombinedReportFileId, setLoadingCombinedReportFileId] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const usersData = await getAdminUsers();
      setUsers(usersData);
    } catch (error) {
      toast.error("Failed to load users data.");
    }

    try {
      const projectsData = await getAdminProjects();
      setProjects(projectsData);
    } catch (error) {
      toast.error("Failed to load projects data.");
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user permanently? This will also delete all their projects and files.")) return;
    try {
      await deleteAdminUser(id);
      toast.success("User deleted successfully.");
      loadData();
      if (selectedProject && projects.find((p) => p.id === selectedProject.id)?.userId === id) {
        setSelectedProject(null);
        setProjectFiles([]);
      }
    } catch (error) {
      toast.error("Failed to delete user.");
    }
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project permanently?")) return;
    try {
      await deleteAdminProject(id);
      toast.success("Project deleted successfully.");
      loadData();
      if (selectedProject?.id === id) {
        setSelectedProject(null);
        setProjectFiles([]);
      }
    } catch (error) {
      toast.error("Failed to delete project.");
    }
  };

  const handleViewProjectFiles = async (project) => {
    setSelectedProject(project);
    setLoadingFiles(true);
    try {
      const response = await getFilesByProject(project.id);
      setProjectFiles(response.data);
    } catch (error) {
      toast.error("Failed to load files for this project.");
    } finally {
      setLoadingFiles(false);
    }
  };

  const handleDeleteFile = async (fileId) => {
    if (!window.confirm("Are you sure you want to delete this code file?")) return;
    try {
      await deleteCodeFile(fileId);
      toast.success("File deleted successfully.");
      // Refresh project files list
      if (selectedProject) {
        handleViewProjectFiles(selectedProject);
      }
    } catch (error) {
      toast.error("Failed to delete file.");
    }
  };

  const handleCombinedReport = async (fileId) => {
    setLoadingCombinedReportFileId(fileId);
    try {
      const data = await getCombinedAnalysis(fileId);
      generateCombinedReportPdf(data);
      toast.success("Report generated and downloaded successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to generate PDF report.");
    } finally {
      setLoadingCombinedReportFileId(null);
    }
  };

  const handleViewCode = (file) => {
    setSelectedFile(file);
    setShowViewModal(true);
  };

  const handleCloseViewCode = () => {
    setSelectedFile(null);
    setShowViewModal(false);
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email?.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.role?.toLowerCase().includes(userSearch.toLowerCase())
  );

  const filteredProjects = projects.filter(
    (p) =>
      p.projectName?.toLowerCase().includes(projectSearch.toLowerCase()) ||
      p.projectDescription?.toLowerCase().includes(projectSearch.toLowerCase()) ||
      p.programmingLanguage?.toLowerCase().includes(projectSearch.toLowerCase())
  );

  // Chart Data Preparation
  const roleDistribution = [
    { name: "Admin", value: users.filter((u) => u.role === "ADMIN").length },
    { name: "User", value: users.filter((u) => u.role === "USER").length },
  ];
  const ROLE_COLORS = ["#dc3545", "#0d6efd"];

  const languageCounts = projects.reduce((acc, proj) => {
    const lang = proj.programmingLanguage || "Unknown";
    acc[lang] = (acc[lang] || 0) + 1;
    return acc;
  }, {});

  const languageDistribution = Object.keys(languageCounts).map((key) => ({
    name: key,
    count: languageCounts[key],
  }));

  return (
    <DashboardLayout>
      <ToastContainer />
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>🛡️ Admin Workspace</h2>
        <button className="btn btn-outline-primary" onClick={loadData}>
          🔄 Refresh Data
        </button>
      </div>

      {/* Summary cards */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card shadow border-0 text-center p-3">
            <div style={{ fontSize: "40px" }}>👥</div>
            <h5 className="mt-2 text-muted">Total Users</h5>
            <h2 className="text-primary">{users.length}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow border-0 text-center p-3">
            <div style={{ fontSize: "40px" }}>📁</div>
            <h5 className="mt-2 text-muted">Total Projects</h5>
            <h2 className="text-success">{projects.length}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow border-0 text-center p-3">
            <div style={{ fontSize: "40px" }}>🔑</div>
            <h5 className="mt-2 text-muted">Admins</h5>
            <h2 className="text-danger">
              {users.filter((u) => u.role === "ADMIN").length}
            </h2>
          </div>
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="card shadow border-0">
            <div className="card-body">
              <h5 className="card-title text-center mb-4">User Roles Distribution</h5>
              <div style={{ width: "100%", height: 300 }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={roleDistribution}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label
                    >
                      {roleDistribution.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={ROLE_COLORS[index % ROLE_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <RechartsTooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card shadow border-0">
            <div className="card-body">
              <h5 className="card-title text-center mb-4">Projects by Language</h5>
              <div style={{ width: "100%", height: 300 }}>
                <ResponsiveContainer>
                  <BarChart data={languageDistribution} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis allowDecimals={false} />
                    <RechartsTooltip />
                    <Bar dataKey="count" fill="#198754" name="Number of Projects" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation tabs */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "users" ? "active fw-bold" : ""}`}
            onClick={() => setActiveTab("users")}
          >
            👥 Manage Users
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "projects" ? "active fw-bold" : ""}`}
            onClick={() => setActiveTab("projects")}
          >
            📁 Manage Projects
          </button>
        </li>
      </ul>

      {/* Tab content: Users */}
      {activeTab === "users" && (
        <div className="card shadow">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0">User Accounts</h5>
              <input
                type="text"
                className="form-control w-auto"
                placeholder="Search by name, email, role..."
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
              />
            </div>

            <table className="table table-striped table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center">
                      No users found
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user) => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span
                          className={`badge ${
                            user.role === "ADMIN" ? "bg-danger" : "bg-secondary"
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDeleteUser(user.id)}
                          disabled={user.role === "ADMIN"}
                          title={user.role === "ADMIN" ? "Cannot delete admin users" : "Delete user"}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab content: Projects */}
      {activeTab === "projects" && (
        <div className="row">
          <div className="col-12 mb-4">
            <div className="card shadow">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="mb-0">User Projects</h5>
                  <input
                    type="text"
                    className="form-control w-auto"
                    placeholder="Search projects..."
                    value={projectSearch}
                    onChange={(e) => setProjectSearch(e.target.value)}
                  />
                </div>

                <table className="table table-striped table-hover align-middle">
                  <thead className="table-dark">
                    <tr>
                      <th>ID</th>
                      <th>Project Name</th>
                      <th>Language</th>
                      <th>Description</th>
                      <th>GitHub URL</th>
                      <th style={{ width: "220px" }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProjects.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="text-center">
                          No projects found
                        </td>
                      </tr>
                    ) : (
                      filteredProjects.map((project) => (
                        <tr
                          key={project.id}
                          className={selectedProject?.id === project.id ? "table-primary" : ""}
                        >
                          <td>{project.id}</td>
                          <td><strong>{project.projectName}</strong></td>
                          <td>
                            <span className="badge bg-info text-dark">
                              {project.programmingLanguage}
                            </span>
                          </td>
                          <td>{project.projectDescription || "—"}</td>
                          <td>
                            {project.githubUrl ? (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                Link
                              </a>
                            ) : (
                              "—"
                            )}
                          </td>
                          <td>
                            <button
                              className="btn btn-primary btn-sm me-2"
                              onClick={() => handleViewProjectFiles(project)}
                            >
                              🔍 View Files
                            </button>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDeleteProject(project.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Sub-section: Selected Project Files */}
          {selectedProject && (
            <div className="col-12">
              <div className="card shadow border-primary">
                <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">
                    📂 Files in Project: <strong>{selectedProject.projectName}</strong>
                  </h5>
                  <button
                    className="btn btn-close btn-close-white"
                    onClick={() => {
                      setSelectedProject(null);
                      setProjectFiles([]);
                    }}
                  ></button>
                </div>
                <div className="card-body">
                  {loadingFiles ? (
                    <div className="text-center p-4">
                      <span className="spinner-border text-primary" role="status"></span>
                      <p className="mt-2">Loading project file structure...</p>
                    </div>
                  ) : projectFiles.length === 0 ? (
                    <div className="text-center p-4 text-muted">
                      No code files have been uploaded to this project yet.
                    </div>
                  ) : (
                    <table className="table table-bordered table-hover align-middle">
                      <thead className="table-light">
                        <tr>
                          <th>ID</th>
                          <th>File Name</th>
                          <th>Relative Path</th>
                          <th>Language</th>
                          <th style={{ width: "350px" }}>Review Actions & Reports</th>
                        </tr>
                      </thead>
                      <tbody>
                        {projectFiles.map((file) => (
                          <tr key={file.id}>
                            <td>{file.id}</td>
                            <td><strong>{file.fileName}</strong></td>
                            <td className="text-muted"><code>{file.relativePath || file.fileName}</code></td>
                            <td>
                              <span className="badge bg-secondary">{file.programmingLanguage}</span>
                            </td>
                            <td>
                              <button
                                className="btn btn-outline-dark btn-sm me-2"
                                onClick={() => handleViewCode(file)}
                              >
                                📄 View Code
                              </button>
                              <button
                                className="btn btn-outline-primary btn-sm me-2"
                                disabled={loadingCombinedReportFileId === file.id}
                                onClick={() => handleCombinedReport(file.id)}
                              >
                                {loadingCombinedReportFileId === file.id ? (
                                  <>
                                    <span className="spinner-border spinner-border-sm me-1" role="status"></span>
                                    Generating...
                                  </>
                                ) : (
                                  "📊 Combined Report (PDF)"
                                )}
                              </button>
                              <button
                                className="btn btn-danger btn-sm"
                                onClick={() => handleDeleteFile(file.id)}
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Code viewer modal */}
      <ViewCodeModal
        show={showViewModal}
        handleClose={handleCloseViewCode}
        file={selectedFile}
      />
    </DashboardLayout>
  );
}

export default AdminDashboard;
