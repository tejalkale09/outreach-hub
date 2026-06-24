import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

function Linkedin() {

  const [stats, setStats] = useState({
    connections: 0,
    messages: 0,
    comments: 0,
    likes: 0,
  });

  const [chartData, setChartData] = useState([]);
  const [leadData, setLeadData] = useState([]);

  useEffect(() => {
    getLinkedinData();
  }, []);

  async function getLinkedinData() {

    const { data, error } = await supabase
      .from("Linkedin_engagement")
      .select("*");

    if (error) {
      console.log(error);
      return;
    }

    setLeadData(data);

    const connections =
      data.filter(
        x => x.connection_sent?.toLowerCase() === "yes"
      ).length;

    const messages =
      data.filter(
        x => x.message_sent?.toLowerCase() === "yes"
      ).length;

    const comments =
      data.filter(
        x => x.comment_added?.toLowerCase() === "yes"
      ).length;

    const likes =
      data.filter(
        x => x.post_liked?.toLowerCase() === "yes"
      ).length;

    setStats({
      connections,
      messages,
      comments,
      likes
    });

    setChartData([
      {
        name: "Connections",
        value: connections
      },
      {
        name: "Messages",
        value: messages
      },
      {
        name: "Comments",
        value: comments
      },
      {
        name: "Likes",
        value: likes
      }
    ]);
  }

  return (
    <div className="main">

      <h1 className="page-title">
        LinkedIn Outreach Dashboard
      </h1>

      <p className="subtitle">
        Monitor and optimize your LinkedIn outreach performance.
      </p>

      {/* STATS */}

      <div className="stats-grid">

        <div className="card card1">
          <h4>Connections Sent</h4>
          <h1>{stats.connections}</h1>
        </div>

        <div className="card card2">
          <h4>Messages Sent</h4>
          <h1>{stats.messages}</h1>
        </div>

        <div className="card card3">
          <h4>Comments Added</h4>
          <h1>{stats.comments}</h1>
        </div>

        <div className="card card4">
          <h4>Posts Liked</h4>
          <h1>{stats.likes}</h1>
        </div>

      </div>

      {/* TABLE + SUMMARY */}

      <div className="dashboard-section">

        {/* TABLE */}

        <div className="insight-card">

          <h2>👥 Prospect Status</h2>

          <table>

            <thead>
              <tr>
                <th>Name</th>
                <th>Connected</th>
              </tr>
            </thead>

            <tbody>

              {leadData.map((lead, index) => (

                <tr key={index}>

                  <td>{lead.provider_id}</td>

                  <td>
                    {lead.connection_sent === "Yes"
                      ? "✅ Yes"
                      : "❌ No"}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* PERFORMANCE */}

        <div className="activity-card">

          <h2>📊 Performance Summary</h2>

          <div className="progress-box">

            <span>
              Connections ({stats.connections})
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
              Messages ({stats.messages})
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
              Comments ({stats.comments})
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

      {/* GRAPH */}

      <div className="chart-box">

        <h2 style={{ marginBottom: "25px" }}>
          🚀 Outreach Performance
        </h2>

        <ResponsiveContainer
          width="100%"
          height={420}
        >

          <AreaChart data={chartData}>

            <defs>

              <linearGradient
                id="linkedinGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >

                <stop
                  offset="5%"
                  stopColor="#00E5FF"
                  stopOpacity={0.8}
                />

                <stop
                  offset="95%"
                  stopColor="#00E5FF"
                  stopOpacity={0}
                />

              </linearGradient>

            </defs>

            <CartesianGrid
              strokeDasharray="5 5"
              stroke="rgba(255,255,255,.08)"
            />

            <XAxis
              dataKey="name"
              stroke="#94A3B8"
            />

            <YAxis
              stroke="#94A3B8"
            />

            <Tooltip
              contentStyle={{
                background:
                  "rgba(15,23,42,.95)",
                border:
                  "1px solid rgba(255,255,255,.1)",
                borderRadius: "16px",
                color: "#fff"
              }}
            />

            <Area
              type="monotone"
              dataKey="value"
              stroke="#00E5FF"
              strokeWidth={4}
              fill="url(#linkedinGradient)"

              dot={{
                fill: "#00E5FF",
                stroke: "#fff",
                strokeWidth: 2,
                r: 8
              }}

              activeDot={{
                r: 10,
                fill: "#14F195"
              }}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default Linkedin;