import { useState } from "react";
import { toast } from "react-toastify";
import { getComplexityAnalysis } from "../services/complexityService";

function useComplexity() {

  const [complexity, setComplexity] = useState(null);
  const [showComplexityModal, setShowComplexityModal] = useState(false);
  const [loadingComplexityFileId, setLoadingComplexityFileId] = useState(null);

  const handleComplexity = async (fileId) => {

    try {

      setLoadingComplexityFileId(fileId);

      const response = await getComplexityAnalysis(fileId);

      setComplexity(response.data);
      setShowComplexityModal(true);

    } catch (error) {

      toast.error("Failed to analyze complexity.");

    } finally {

      setLoadingComplexityFileId(null);

    }

  };

  const handleCloseComplexity = () => {
    setShowComplexityModal(false);
    setComplexity(null);
  };

  return {
    complexity,
    showComplexityModal,
    loadingComplexityFileId,
    handleComplexity,
    handleCloseComplexity,
  };
}

export default useComplexity;