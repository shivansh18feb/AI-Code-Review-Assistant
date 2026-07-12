import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  uploadCode,
  getFilesByProject,
  deleteCodeFile,
} from "../services/codeFileService";

function useCodeFiles(selectedProject) {

  const [files, setFiles] = useState([]);

  useEffect(() => {

    if (selectedProject) {
      loadFiles(selectedProject);
    } else {
      setFiles([]);
    }

  }, [selectedProject]);

  const loadFiles = async (projectId) => {

    try {

      const response = await getFilesByProject(projectId);

      setFiles(response.data);

    } catch (error) {

      console.error(error);

      toast.error("Unable to load files.");

    }

  };

  const handleUpload = async (codeFile, resetCodeFile) => {

    if (!selectedProject) {

      toast.warning("Please select a project.");

      return false;

    }

    try {

      await uploadCode(selectedProject, codeFile);

      toast.success("Code uploaded successfully!");

      resetCodeFile();

      loadFiles(selectedProject);

      return true;

    } catch (error) {

      console.error(error);

      toast.error("Upload failed.");

      return false;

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

  return {

    files,

    loadFiles,

    handleUpload,

    handleDelete,

  };

}

export default useCodeFiles;