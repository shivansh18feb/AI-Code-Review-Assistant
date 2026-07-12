import { useState } from "react";
import { toast } from "react-toastify";
import { generateUnitTests } from "../services/unitTestService";

function useUnitTests() {

  const [showUnitTestModal, setShowUnitTestModal] = useState(false);
  const [unitTestResult, setUnitTestResult] = useState(null);
  const [generatingUnitTestFileId, setGeneratingUnitTestFileId] = useState(null);

  const handleGenerateUnitTests = async (fileId) => {

    try {

      setGeneratingUnitTestFileId(fileId);

      const result = await generateUnitTests(fileId);

      setUnitTestResult(result);

      setShowUnitTestModal(true);

      toast.success("Unit tests generated successfully!");

    } catch (error) {

      console.error(error);

      toast.error("Unable to generate unit tests.");

    } finally {

      setGeneratingUnitTestFileId(null);

    }

  };

  const handleCloseUnitTests = () => {

    setShowUnitTestModal(false);

    setUnitTestResult(null);

  };

  const handleCopyUnitTests = async () => {

    if (!unitTestResult?.unitTests) return;

    await navigator.clipboard.writeText(unitTestResult.unitTests);

    toast.success("Unit tests copied successfully!");

  };

  const handleDownloadUnitTests = () => {

    if (!unitTestResult?.unitTests) return;

    let extension = "txt";

    switch (unitTestResult.programmingLanguage?.toLowerCase()) {
      case "java":
        extension = "java";
        break;
      case "python":
        extension = "py";
        break;
      case "javascript":
        extension = "js";
        break;
      default:
        extension = "txt";
    }

    const blob = new Blob(
      [unitTestResult.unitTests],
      { type: "text/plain" }
    );

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = `GeneratedUnitTests.${extension}`;

    link.click();

    window.URL.revokeObjectURL(url);

    toast.success("Download started.");

  };

  return {

    unitTestResult,

    showUnitTestModal,

    generatingUnitTestFileId,

    handleGenerateUnitTests,

    handleCloseUnitTests,

    handleCopyUnitTests,

    handleDownloadUnitTests,

  };

}

export default useUnitTests;