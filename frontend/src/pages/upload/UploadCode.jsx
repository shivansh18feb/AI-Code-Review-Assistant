import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";

import UploadForm from "../../components/upload/UploadForm";
import UploadedFilesTable from "../../components/upload/UploadedFilesTable";
import ViewCodeModal from "../../components/upload/ViewCodeModal";
import AiReviewModal from "../../components/review/AiReviewModal";

import { getProjects } from "../../services/projectService";
import {
  uploadCode,
  getFilesByProject,
  deleteCodeFile,
} from "../../services/codeFileService";
import { generateAiReview } from "../../services/reviewService";

function UploadCode() {

  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState("");

  const [codeFile, setCodeFile] = useState({
    fileName: "",
    programmingLanguage: "",
    content: "",
  });

  const [files, setFiles] =useState([]);

  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const [showReviewModal, setShowReviewModal] = useState(false);
  const [review, setReview] = useState(null);

  // ✅ Changed from boolean to file ID
  const [reviewingFileId, setReviewingFileId] = useState(null);

  useEffect(() => {
    loadProjects();
  }, []);

  useEffect(() => {
    if (selectedProject) {
      loadFiles(selectedProject);
    } else {
      setFiles([]);
    }
  }, [selectedProject]);

  const loadProjects = async () => {

    try {

      const response = await getProjects();

      setProjects(response.data);

      if (response.data.length > 0) {
        setSelectedProject(response.data[0].id);
      }

    } catch (error) {

      console.error(error);
      toast.error("Unable to load projects.");

    }

  };

  const loadFiles = async (projectId) => {

    try {

      const response = await getFilesByProject(projectId);

      setFiles(response.data);

    } catch (error) {

      console.error(error);
      toast.error("Unable to load files.");

    }

  };

  const handleChange = (e) => {

    setCodeFile({
      ...codeFile,
      [e.target.name]: e.target.value,
    });

  };

  const handleUpload = async (e) => {

    e.preventDefault();

    if (!selectedProject) {
      toast.warning("Please select a project.");
      return;
    }

    try {

      await uploadCode(selectedProject, codeFile);

      toast.success("Code uploaded successfully!");

      setCodeFile({
        fileName: "",
        programmingLanguage: "",
        content: "",
      });

      loadFiles(selectedProject);

    } catch (error) {

      console.error(error);
      toast.error("Upload failed.");

    }

  };

  const handleDelete = async (id) => {

    if (!window.confirm("Delete this file?")) return;

    try {

      await deleteCodeFile(id);

      toast.success("File deleted successfully!");

      loadFiles(selectedProject);

    } catch (error) {

      console.error(error);
      toast.error("Unable to delete file.");

    }

  };

  const handleView = (file) => {

    setSelectedFile(file);

    setShowViewModal(true);

  };

  const handleCloseView = () => {

    setSelectedFile(null);

    setShowViewModal(false);

  };

  // ✅ Updated
  const handleReview = async (fileId) => {

    try {

      setReviewingFileId(fileId);

      const response = await generateAiReview(fileId);

      setReview(response.data);

      setShowReviewModal(true);

      toast.success("AI Review Generated Successfully!");

      loadFiles(selectedProject);

    } catch (error) {

      console.error(error);

      toast.error("Unable to generate AI review.");

    } finally {

      setReviewingFileId(null);

    }

  };

  const handleCloseReview = () => {

    setShowReviewModal(false);

    setReview(null);

  };

  return (

    <DashboardLayout>

      <h2 className="mb-4">
        Upload Code
      </h2>

      <UploadForm
        projects={projects}
        selectedProject={selectedProject}
        setSelectedProject={setSelectedProject}
        codeFile={codeFile}
        handleChange={handleChange}
        handleUpload={handleUpload}
      />

      <UploadedFilesTable
        files={files}
        onView={handleView}
        onDelete={handleDelete}
        onReview={handleReview}
        reviewingFileId={reviewingFileId}
      />

      <ViewCodeModal
        show={showViewModal}
        handleClose={handleCloseView}
        file={selectedFile}
      />

      <AiReviewModal
        show={showReviewModal}
        handleClose={handleCloseReview}
        review={review}
      />

    </DashboardLayout>

  );

}

export default UploadCode;