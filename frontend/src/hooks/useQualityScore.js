import { useState } from "react";
import { toast } from "react-toastify";

import { generateQualityScore } from "../services/qualityScoreService";

function useQualityScore() {

  const [showQualityModal, setShowQualityModal] = useState(false);
  const [qualityScore, setQualityScore] = useState(null);
  const [qualityScoringFileId, setQualityScoringFileId] = useState(null);

  const handleQualityScore = async (fileId) => {

    try {

      setQualityScoringFileId(fileId);

      const result = await generateQualityScore(fileId);

      setQualityScore(result);

      setShowQualityModal(true);

      toast.success("Quality Score Generated!");

    } catch (error) {

      console.error(error);

      toast.error("Unable to generate quality score.");

    } finally {

      setQualityScoringFileId(null);

    }

  };

  const handleCloseQualityModal = () => {

    setShowQualityModal(false);

    setQualityScore(null);

  };

  return {

    qualityScore,

    showQualityModal,

    qualityScoringFileId,

    handleQualityScore,

    handleCloseQualityModal,

  };

}

export default useQualityScore;