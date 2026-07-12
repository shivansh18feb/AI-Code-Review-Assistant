import { useState } from "react";
import { toast } from "react-toastify";

import { generateAiReview } from "../services/reviewService";

function useAiReview() {

  const [showReviewModal, setShowReviewModal] = useState(false);
  const [review, setReview] = useState(null);
  const [reviewingFileId, setReviewingFileId] = useState(null);

  const handleReview = async (fileId) => {

    try {

      setReviewingFileId(fileId);

      const response = await generateAiReview(fileId);

      setReview(response.data);

      setShowReviewModal(true);

      toast.success("AI Review Generated Successfully!");

    } catch (error) {

      console.error(error);

      toast.error("Unable to generate AI review.");

    } finally {

      setReviewingFileId(null);

    }

  };

  const handleCloseReview = () => {

    setShowReviewModal(false);

    setReview(null);

  };

  return {

    review,

    showReviewModal,

    reviewingFileId,

    handleReview,

    handleCloseReview,

  };

}

export default useAiReview;