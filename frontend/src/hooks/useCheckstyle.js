import { useState } from "react";
import { toast } from "react-toastify";

import { analyzeCheckstyle } from "../services/checkstyleService";

function useCheckstyle() {

  const [checkstyleResult, setCheckstyleResult] = useState(null);

  const [showCheckstyleModal, setShowCheckstyleModal] = useState(false);

  const [loadingCheckstyleFileId, setLoadingCheckstyleFileId] =
    useState(null);

  const handleCheckstyle = async (fileId) => {

    try {

      setLoadingCheckstyleFileId(fileId);

      const result = await analyzeCheckstyle(fileId);

      setCheckstyleResult(result);

      setShowCheckstyleModal(true);

    } catch {

      toast.error("Failed to analyze Checkstyle.");

    } finally {

      setLoadingCheckstyleFileId(null);

    }

  };

  const handleCloseCheckstyle = () => {

    setShowCheckstyleModal(false);

    setCheckstyleResult(null);

  };

  return {

    checkstyleResult,
    showCheckstyleModal,
    loadingCheckstyleFileId,
    handleCheckstyle,
    handleCloseCheckstyle,

  };

}

export default useCheckstyle;