import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getProjects } from "../services/projectService";

function useProjects() {

  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState("");

  useEffect(() => {
    loadProjects();
  }, []);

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

  return {
    projects,
    selectedProject,
    setSelectedProject,
    loadProjects,
  };

}

export default useProjects;