import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getDashboardStats } from "../../services/dashboardService";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer
} from "recharts";

function Dashboard() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalFiles: 0,
    totalReviews: 0,
  });

  useEffect(() => {
    loadDashboardStats();
  }, []);

  const loadDashboardStats = async () => {
    try {
      const response = await getDashboardStats();

      console.log("========== DASHBOARD ==========");
      console.log("Full Response:", response);
      console.log("Response Data:", response.data);

      setStats(response.data);

      console.log("State Updated Successfully");
    } catch (error) {
      console.error("Dashboard Error:", error);

      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Response:", error.response.data);
      }
    }
  };

  console.log("Current Stats:", stats);

  return (
    <DashboardLayout>
      <h2 className="mb-4">Dashboard</h2>

      <div className="row">

        <div className="col-md-4 mb-4">
          <div className="card shadow border-0 h-100">
            <div className="card-body text-center">

              <div style={{ fontSize: "50px" }}>
                📁
              </div>

              <h5 className="mt-3">
                Total Projects
              </h5>

              <h1 className="text-primary">
                {stats.totalProjects}
              </h1>

            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card shadow border-0 h-100">
            <div className="card-body text-center">

              <div style={{ fontSize: "50px" }}>
                💻
              </div>

              <h5 className="mt-3">
                Uploaded Files
              </h5>

              <h1 className="text-success">
                {stats.totalFiles}
              </h1>

            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card shadow border-0 h-100">
            <div className="card-body text-center">

              <div style={{ fontSize: "50px" }}>
                🤖
              </div>

              <h5 className="mt-3">
                AI Reviews
              </h5>

              <h1 className="text-danger">
                {stats.totalReviews}
              </h1>

            </div>
          </div>
        </div>

      </div>

      {/* User Activity Chart */}
      <div className="row">
        <div className="col-12">
          <div className="card shadow border-0">
            <div className="card-body">
              <h5 className="card-title text-center mb-4">Your Activity Overview</h5>
              <div style={{ width: "100%", height: 350 }}>
                <ResponsiveContainer>
                  <BarChart
                    data={[
                      { name: 'Projects', count: stats.totalProjects, fill: '#0d6efd' },
                      { name: 'Files Uploaded', count: stats.totalFiles, fill: '#198754' },
                      { name: 'AI Reviews', count: stats.totalReviews, fill: '#dc3545' }
                    ]}
                    margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis allowDecimals={false} />
                    <RechartsTooltip cursor={{fill: 'transparent'}} />
                    <Bar dataKey="count" name="Total Count" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;