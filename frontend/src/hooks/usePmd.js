import { useState } from "react";
import { toast } from "react-toastify";
import { analyzePmd } from "../services/pmdService";

function usePmd() {
  const [pmdResult, setPmdResult] = useState(null);
  const [showPmdModal, setShowPmdModal] = useState(false);
  const [loadingPmdFileId, setLoadingPmdFileId] = useState(null);

  const handlePmd = async (fileId) => {
    try {
      setLoadingPmdFileId(fileId);
      const result = await analyzePmd(fileId);
      setPmdResult(result);
      setShowPmdModal(true);
    } catch {
      toast.error("Failed to run PMD analysis.");
    } finally {
      setLoadingPmdFileId(null);
    }
  };

  const handleClosePmd = () => {
    setShowPmdModal(false);
    setPmdResult(null);
  };

  return {
    pmdResult,
    showPmdModal,
    loadingPmdFileId,
    handlePmd,
    handleClosePmd,
  };
}

export default usePmd;
