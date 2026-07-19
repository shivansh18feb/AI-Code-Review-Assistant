import { useState } from "react";
import { toast } from "react-toastify";
import { analyzeSpotBugs } from "../services/spotBugsService";

function useSpotBugs() {
  const [spotBugsResult, setSpotBugsResult] = useState(null);
  const [showSpotBugsModal, setShowSpotBugsModal] = useState(false);
  const [loadingSpotBugsFileId, setLoadingSpotBugsFileId] = useState(null);

  const handleSpotBugs = async (fileId) => {
    try {
      setLoadingSpotBugsFileId(fileId);
      const result = await analyzeSpotBugs(fileId);
      setSpotBugsResult(result);
      setShowSpotBugsModal(true);
    } catch {
      toast.error("Failed to run SpotBugs analysis.");
    } finally {
      setLoadingSpotBugsFileId(null);
    }
  };

  const handleCloseSpotBugs = () => {
    setShowSpotBugsModal(false);
    setSpotBugsResult(null);
  };

  return {
    spotBugsResult,
    showSpotBugsModal,
    loadingSpotBugsFileId,
    handleSpotBugs,
    handleCloseSpotBugs,
  };
}

export default useSpotBugs;
