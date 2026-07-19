import { useState } from "react";
import { toast } from "react-toastify";
import { getCombinedAnalysis } from "../../services/analysisService";
import { generateCombinedReportPdf } from "../../utils/reportGenerator";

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
import useComplexity from "../../hooks/useComplexity";
import ComplexityModal from "../../components/complexity/ComplexityModal";
import useCheckstyle from "../../hooks/useCheckstyle";
import CheckstyleModal from "../../components/checkstyle/CheckstyleModal";
import usePmd from "../../hooks/usePmd";
import PmdModal from "../../components/pmd/PmdModal";
import useSpotBugs from "../../hooks/useSpotBugs";
import SpotBugsModal from "../../components/spotbugs/SpotBugsModal";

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
    handleUploadZip,
    zipUploading,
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
  // Complexity Analysis
  // =========================
  const {
    complexity,
    showComplexityModal,
    loadingComplexityFileId,
    handleComplexity,
    handleCloseComplexity,
  } = useComplexity();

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
  // Checkstyle
  // =========================
  const {
    checkstyleResult,
    showCheckstyleModal,
    loadingCheckstyleFileId,
    handleCheckstyle,
    handleCloseCheckstyle,
  } = useCheckstyle();

  // =========================
  // PMD
  // =========================
  const {
    pmdResult,
    showPmdModal,
    loadingPmdFileId,
    handlePmd,
    handleClosePmd,
  } = usePmd();

  // =========================
  // SpotBugs
  // =========================
  const {
    spotBugsResult,
    showSpotBugsModal,
    loadingSpotBugsFileId,
    handleSpotBugs,
    handleCloseSpotBugs,
  } = useSpotBugs();

  // =========================
  // Combined PDF Report
  // =========================
  const [loadingCombinedReportFileId, setLoadingCombinedReportFileId] = useState(null);

  const handleCombinedReport = async (fileId) => {
    setLoadingCombinedReportFileId(fileId);
    try {
      const data = await getCombinedAnalysis(fileId);
      generateCombinedReportPdf(data);
      toast.success("PDF Report generated successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to generate combined PDF report.");
    } finally {
      setLoadingCombinedReportFileId(null);
    }
  };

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
        handleUploadZip={handleUploadZip}
        zipUploading={zipUploading}
      />

      <UploadedFilesTable
      files={files}
      onView={handleView}
      onDelete={handleDelete}
      onReview={handleReview}
      onRefactor={handleRefactor}
      onQualityScore={handleQualityScore}
      onComplexity={handleComplexity}
      onCheckstyle={handleCheckstyle}
      onPmd={handlePmd}
      onSpotBugs={handleSpotBugs}
      onGenerateUnitTests={handleGenerateUnitTests}
      onGenerateDocumentation={handleGenerateDocumentation}
      onCombinedReport={handleCombinedReport}
      reviewingFileId={reviewingFileId}
      refactoringFileId={refactoringFileId}
      qualityScoringFileId={qualityScoringFileId}
      loadingComplexityFileId={loadingComplexityFileId}
      loadingCheckstyleFileId={loadingCheckstyleFileId}
      loadingPmdFileId={loadingPmdFileId}
      loadingSpotBugsFileId={loadingSpotBugsFileId}
      generatingUnitTestFileId={generatingUnitTestFileId}
      generatingDocumentationFileId={generatingDocumentationFileId}
      loadingCombinedReportFileId={loadingCombinedReportFileId}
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

      <ComplexityModal
        show={showComplexityModal}
        onHide={handleCloseComplexity}
        complexity={complexity}
      />

      <CheckstyleModal
      show={showCheckstyleModal}
      handleClose={handleCloseCheckstyle}
      result={checkstyleResult}
      />

      <PmdModal
        show={showPmdModal}
        handleClose={handleClosePmd}
        result={pmdResult}
      />

      <SpotBugsModal
        show={showSpotBugsModal}
        handleClose={handleCloseSpotBugs}
        result={spotBugsResult}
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