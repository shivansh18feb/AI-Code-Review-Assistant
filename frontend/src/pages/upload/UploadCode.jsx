import { useState } from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import UploadForm from "../../components/upload/UploadForm";
import UploadedFilesTable from "../../components/upload/UploadedFilesTable";
import ViewCodeModal from "../../components/upload/ViewCodeModal";

import AiReviewModal from "../../components/review/AiReviewModal";
import RefactorModal from "../../components/refactor/RefactorModal";
import QualityScoreModal from "../../components/quality/QualityScoreModal";
import UnitTestModal from "../../components/review/UnitTestModal";
import DocumentationModal from "../../components/documentation/DocumentationModal";

import useProjects from "../../hooks/useProjects";
import useCodeFiles from "../../hooks/useCodeFiles";
import useAiReview from "../../hooks/useAiReview";
import useRefactor from "../../hooks/useRefactor";
import useQualityScore from "../../hooks/useQualityScore";
import useViewCode from "../../hooks/useViewCode";
import useUnitTests from "../../hooks/useUnitTests";
import useDocumentation from "../../hooks/useDocumentation";

function UploadCode() {

  const [codeFile, setCodeFile] = useState({
    fileName: "",
    programmingLanguage: "",
    content: "",
  });

  // =========================
  // Projects
  // =========================
  const {
    projects,
    selectedProject,
    setSelectedProject,
  } = useProjects();

  // =========================
  // Code Files
  // =========================
  const {
    files,
    handleUpload,
    handleDelete,
  } = useCodeFiles(selectedProject);

  // =========================
  // View Code
  // =========================
  const {
    showViewModal,
    selectedFile,
    handleView,
    handleCloseView,
  } = useViewCode();

  // =========================
  // AI Review
  // =========================
  const {
    review,
    showReviewModal,
    reviewingFileId,
    handleReview,
    handleCloseReview,
  } = useAiReview();

  // =========================
  // AI Refactor
  // =========================
  const {
    refactorResult,
    showRefactorModal,
    refactoringFileId,
    handleRefactor,
    handleCloseRefactor,
    handleCopyRefactoredCode,
    handleDownloadRefactoredCode,
  } = useRefactor();

  // =========================
  // Quality Score
  // =========================
  const {
    qualityScore,
    showQualityModal,
    qualityScoringFileId,
    handleQualityScore,
    handleCloseQualityModal,
  } = useQualityScore();

  // =========================
  // Unit Tests
  // =========================
  const {
    unitTestResult,
    showUnitTestModal,
    generatingUnitTestFileId,
    handleGenerateUnitTests,
    handleCloseUnitTests,
    handleCopyUnitTests,
    handleDownloadUnitTests,
  } = useUnitTests();

  // =========================
  // Documentation
  // =========================
  const {
    documentationResult,
    showDocumentationModal,
    generatingDocumentationFileId,
    handleGenerateDocumentation,
    handleCloseDocumentation,
    handleCopyDocumentation,
    handleDownloadDocumentation,
  } = useDocumentation();

  // =========================
  // Form Handling
  // =========================
  const handleChange = (e) => {
    setCodeFile({
      ...codeFile,
      [e.target.name]: e.target.value,
    });
  };

  const onUpload = async (e) => {

    e.preventDefault();

    await handleUpload(
      codeFile,
      () =>
        setCodeFile({
          fileName: "",
          programmingLanguage: "",
          content: "",
        })
    );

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
        handleUpload={onUpload}
      />

      <UploadedFilesTable
        files={files}
        onView={handleView}
        onDelete={handleDelete}
        onReview={handleReview}
        onRefactor={handleRefactor}
        onQualityScore={handleQualityScore}
        onGenerateUnitTests={handleGenerateUnitTests}
        onGenerateDocumentation={handleGenerateDocumentation}
        reviewingFileId={reviewingFileId}
        refactoringFileId={refactoringFileId}
        qualityScoringFileId={qualityScoringFileId}
        generatingUnitTestFileId={generatingUnitTestFileId}
        generatingDocumentationFileId={generatingDocumentationFileId}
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

      <RefactorModal
        show={showRefactorModal}
        onHide={handleCloseRefactor}
        loading={refactoringFileId !== null}
        refactorResult={refactorResult}
        onCopy={handleCopyRefactoredCode}
        onDownload={handleDownloadRefactoredCode}
      />

      <QualityScoreModal
        show={showQualityModal}
        onHide={handleCloseQualityModal}
        qualityScore={qualityScore}
      />

      <UnitTestModal
        show={showUnitTestModal}
        handleClose={handleCloseUnitTests}
        result={unitTestResult}
        onCopy={handleCopyUnitTests}
        onDownload={handleDownloadUnitTests}
      />

      <DocumentationModal
        show={showDocumentationModal}
        handleClose={handleCloseDocumentation}
        result={documentationResult}
        onCopy={handleCopyDocumentation}
        onDownload={handleDownloadDocumentation}
      />

    </DashboardLayout>
  );

}

export default UploadCode;