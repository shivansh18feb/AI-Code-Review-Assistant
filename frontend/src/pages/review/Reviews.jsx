import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import AiReviewModal from "../../components/review/AiReviewModal";

import {
  getAllReviews,
  deleteReview,
} from "../../services/reviewService";

function Reviews() {
  const [reviews, setReviews] = useState([]);

  const [selectedReview, setSelectedReview] = useState(null);

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    try {
      const response = await getAllReviews();
      setReviews(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleView = (review) => {
    setSelectedReview(review);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setSelectedReview(null);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Delete this review?"
    );

    if (!confirmDelete) return;

    try {
      await deleteReview(id);

      alert("Review deleted successfully!");

      loadReviews();
    } catch (error) {
      console.error(error);

      alert("Unable to delete review.");
    }
  };

  return (
    <DashboardLayout>

      <h2 className="mb-4">
        AI Review History
      </h2>

      <div className="card shadow">

        <div className="card-body">

          <table className="table table-bordered table-hover">

            <thead className="table-dark">

              <tr>

                <th>ID</th>

                <th>Status</th>

                <th>Reviewed At</th>

                <th>Code File ID</th>

                <th width="180">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {reviews.length === 0 ? (

                <tr>

                  <td
                    colSpan="5"
                    className="text-center"
                  >
                    No Reviews Found
                  </td>

                </tr>

              ) : (

                reviews.map((review) => (

                  <tr key={review.id}>

                    <td>{review.id}</td>

                    <td>
                      <span className="badge bg-success">
                        {review.status}
                      </span>
                    </td>

                    <td>
                      {new Date(
                        review.reviewedAt
                      ).toLocaleString()}
                    </td>

                    <td>
                      {review.codeFileId}
                    </td>

                    <td>

                      <button
                        className="btn btn-info btn-sm me-2"
                        onClick={() =>
                          handleView(review)
                        }
                      >
                        View
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          handleDelete(review.id)
                        }
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

      <AiReviewModal
        show={showModal}
        handleClose={handleClose}
        review={selectedReview}
      />

    </DashboardLayout>
  );
}

export default Reviews;