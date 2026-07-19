import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import AiReviewModal from "../../components/review/AiReviewModal";
import { getAllReviews, deleteReview } from "../../services/reviewService";
import { toast } from "react-toastify";

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [selectedReview, setSelectedReview] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Search + Filter state
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    try {
      const response = await getAllReviews();
      setReviews(response.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load reviews.");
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
    if (!window.confirm("Delete this review?")) return;
    try {
      await deleteReview(id);
      toast.success("Review deleted successfully!");
      loadReviews();
    } catch {
      toast.error("Unable to delete review.");
    }
  };

  // PDF Export — exports current filtered table as a simple styled HTML page
  const handleExportPdf = () => {
    const rows = filtered
      .map(
        (r) =>
          `<tr>
            <td>${r.id}</td>
            <td>${r.status}</td>
            <td>${new Date(r.reviewedAt).toLocaleString()}</td>
            <td>${r.codeFileId}</td>
          </tr>`
      )
      .join("");

    const html = `
      <html><head><title>AI Review History</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #ccc; padding: 8px 12px; text-align: left; }
        th { background: #343a40; color: white; }
        h2 { margin-bottom: 16px; }
      </style></head>
      <body>
        <h2>AI Review History — Exported ${new Date().toLocaleDateString()}</h2>
        <table>
          <thead><tr><th>ID</th><th>Status</th><th>Reviewed At</th><th>File ID</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </body></html>`;

    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "review-history.html";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Exported as HTML!");
  };

  // Filtered + searched reviews
  const filtered = reviews.filter((r) => {
    const matchStatus =
      statusFilter === "ALL" || r.status === statusFilter;
    const matchSearch =
      !search ||
      String(r.id).includes(search) ||
      String(r.codeFileId).includes(search) ||
      r.status?.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  // Unique statuses for filter dropdown
  const statuses = ["ALL", ...new Set(reviews.map((r) => r.status))];

  return (
    <DashboardLayout>
      <h2 className="mb-4">AI Review History</h2>

      <div className="card shadow">
        <div className="card-body">

          {/* Toolbar: Search + Filter + Export */}
          <div className="d-flex flex-wrap gap-2 align-items-center mb-3">
            <input
              type="text"
              className="form-control"
              style={{ maxWidth: "260px" }}
              placeholder="Search by ID, File ID or status..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              className="form-select"
              style={{ maxWidth: "180px" }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s === "ALL" ? "All Statuses" : s}
                </option>
              ))}
            </select>

            <button
              className="btn btn-outline-secondary ms-auto"
              onClick={handleExportPdf}
            >
              ⬇ Export HTML
            </button>
          </div>

          <table className="table table-bordered table-hover">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Status</th>
                <th>Reviewed At</th>
                <th>Code File ID</th>
                <th width="180">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center">
                    No Reviews Found
                  </td>
                </tr>
              ) : (
                filtered.map((review) => (
                  <tr key={review.id}>
                    <td>{review.id}</td>
                    <td>
                      <span className="badge bg-success">{review.status}</span>
                    </td>
                    <td>{new Date(review.reviewedAt).toLocaleString()}</td>
                    <td>{review.codeFileId}</td>
                    <td>
                      <button
                        className="btn btn-info btn-sm me-2"
                        onClick={() => handleView(review)}
                      >
                        View
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(review.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          <small className="text-muted">
            Showing {filtered.length} of {reviews.length} reviews
          </small>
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