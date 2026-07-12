import { useState } from "react";
import { toast } from "react-toastify";

import { refactorCode } from "../services/refactorService";

function useRefactor() {

  const [showRefactorModal, setShowRefactorModal] = useState(false);
  const [refactorResult, setRefactorResult] = useState(null);
  const [refactoringFileId, setRefactoringFileId] = useState(null);

  const handleRefactor = async (fileId) => {

    try {

      setRefactoringFileId(fileId);

      const result = await refactorCode(fileId);

      setRefactorResult(result);

      setShowRefactorModal(true);

      toast.success("AI Refactoring Completed!");

    } catch (error) {

      console.error(error);

      toast.error("Unable to refactor code.");

    } finally {

      setRefactoringFileId(null);

    }

  };

  const handleCloseRefactor = () => {

    setShowRefactorModal(false);

    setRefactorResult(null);

  };

  const handleCopyRefactoredCode = async () => {

    if (!refactorResult?.refactoredCode) return;

    await navigator.clipboard.writeText(
      refactorResult.refactoredCode
    );

    toast.success("Code copied successfully!");

  };

  const handleDownloadRefactoredCode = () => {

    if (!refactorResult?.refactoredCode) return;

    const blob = new Blob(
      [refactorResult.refactoredCode],
      { type: "text/plain" }
    );

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "RefactoredCode.java";

    link.click();

    window.URL.revokeObjectURL(url);

    toast.success("Download started.");

  };

  return {

    refactorResult,

    showRefactorModal,

    refactoringFileId,

    handleRefactor,

    handleCloseRefactor,

    handleCopyRefactoredCode,

    handleDownloadRefactoredCode,

  };

}

export default useRefactor;