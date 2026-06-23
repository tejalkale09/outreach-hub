import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

function Dashboard() {
  const [stats, setStats] = useState({
    clients: 0,
    connections: 0,
    messages: 0,
    comments: 0,
    likes: 0,
    approved: 0,
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  async function fetchDashboardData() {

    // CLIENTS TABLE
    const { data: clientsData } = await supabase
      .from("clients")
      .select("*");

    // LINKEDIN ENGAGEMENT TABLE
    const { data: linkedinData } = await supabase
      .from("Linkedin_engagement")
      .select("*");

    setStats({
      clients: clientsData?.length || 0,

      connections:
        linkedinData?.filter(
          item =>
            item.connection_sent?.toLowerCase() === "yes"
        ).length || 0,

      messages:
        linkedinData?.filter(
          item =>
            item.message_sent?.toLowerCase() === "yes"
        ).length || 0,

      comments:
        linkedinData?.filter(
          item =>
            item.comment_added?.toLowerCase() === "yes"
        ).length || 0,

      likes:
        linkedinData?.filter(
          item =>
            item.post_liked?.toLowerCase() === "yes"
        ).length || 0,

      approved:
        clientsData?.filter(
          item =>
            item.approval_status?.toLowerCase() ===
            "approved"
        ).length || 0,
    });
  }

  return (
    <div className="main">

      <h1 className="page-title">
        Welcome Back 👋
      </h1>

      <p className="subtitle">
        Here's what's happening with your outreach today.
      </p>

      <div className="stats-grid">

        <div className="card card1">
          <h4>Total Clients</h4>
          <h1>{stats.clients}</h1>
        </div>

        <div className="card card2">
          <h4>Connections Sent</h4>
          <h1>{stats.connections}</h1>
        </div>

        <div className="card card3">
          <h4>Messages Sent</h4>
          <h1>{stats.messages}</h1>
        </div>

        <div className="card card4">
          <h4>Comments Added</h4>
          <h1>{stats.comments}</h1>
        </div>

        <div className="card card5">
          <h4>Posts Liked</h4>
          <h1>{stats.likes}</h1>
        </div>

        <div className="card card6">
          <h4>Approved Posts</h4>
          <h1>{stats.approved}</h1>
        </div>

      </div>

      <div className="dashboard-section">

        <div className="insight-card">
          <h2>🔥 Quick Insights</h2>

          <ul>
            <li>
              {stats.connections} connection requests sent.
            </li>

            <li>
              {stats.messages} messages sent.
            </li>

            <li>
              {stats.comments} comments added.
            </li>

            <li>
              {stats.likes} posts liked.
            </li>

            <li>
              {stats.approved} posts approved.
            </li>
          </ul>
        </div>

        <div className="activity-card">
          <h2>📊 Performance Summary</h2>

          <div className="progress-box">
            <span>
              Connections Sent ({stats.connections})
            </span>

            <div className="progress">
              <div
                className="progress-fill"
                style={{
                  width: `${Math.min(
                    stats.connections * 20,
                    100
                  )}%`
                }}
              />
            </div>
          </div>

          <div className="progress-box">
            <span>
              Messages Sent ({stats.messages})
            </span>

            <div className="progress">
              <div
                className="progress-fill"
                style={{
                  width: `${Math.min(
                    stats.messages * 20,
                    100
                  )}%`
                }}
              />
            </div>
          </div>

          <div className="progress-box">
            <span>
              Comments Added ({stats.comments})
            </span>

            <div className="progress">
              <div
                className="progress-fill purple"
                style={{
                  width: `${Math.min(
                    stats.comments * 20,
                    100
                  )}%`
                }}
              />
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;