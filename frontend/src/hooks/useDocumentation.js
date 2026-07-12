import { useState } from "react";
import { toast } from "react-toastify";

import { generateDocumentation } from "../services/documentationService";

function useDocumentation() {

  const [documentationResult, setDocumentationResult] = useState(null);
  const [showDocumentationModal, setShowDocumentationModal] = useState(false);
  const [generatingDocumentationFileId, setGeneratingDocumentationFileId] = useState(null);

  const handleGenerateDocumentation = async (fileId) => {

    try {

      setGeneratingDocumentationFileId(fileId);

      const result = await generateDocumentation(fileId);

      setDocumentationResult(result);

      setShowDocumentationModal(true);

      toast.success("Documentation generated successfully!");

    } catch (error) {

      console.error(error);

      toast.error("Unable to generate documentation.");

    } finally {

      setGeneratingDocumentationFileId(null);

    }

  };

  const handleCloseDocumentation = () => {

    setShowDocumentationModal(false);

    setDocumentationResult(null);

  };

  const handleCopyDocumentation = async () => {

    if (!documentationResult?.documentation) return;

    await navigator.clipboard.writeText(
      documentationResult.documentation
    );

    toast.success("Documentation copied successfully!");

  };

  const handleDownloadDocumentation = () => {

    if (!documentationResult?.documentation) return;

    const blob = new Blob(
      [documentationResult.documentation],
      {
        type: "text/markdown",
      }
    );

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "Documentation.md";

    link.click();

    window.URL.revokeObjectURL(url);

    toast.success("Download started.");

  };

  return {

    documentationResult,

    showDocumentationModal,

    generatingDocumentationFileId,

    handleGenerateDocumentation,

    handleCloseDocumentation,

    handleCopyDocumentation,

    handleDownloadDocumentation,

  };

}

export default useDocumentation;