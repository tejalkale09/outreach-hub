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

function Telegram() {

  const [stats, setStats] = useState({
    meetings: 0,
    posts: 0,
    approvals: 0,
    published: 0,
  });

  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    fetchTelegramData();
  }, []);

  async function fetchTelegramData() {

    const { data, error } = await supabase
      .from("clients")
      .select("*");

    if (error) {
      console.log(error);
      return;
    }

    const meetings =
      data.filter(
        item => item.meeting_date !== null
      ).length;

    const posts =
      data.filter(
        item =>
          item.post_generated?.toLowerCase() === "yes"
      ).length;

    const approvals =
      data.filter(
        item =>
          item.approval_status?.toLowerCase() ===
          "approved"
      ).length;

    const published =
      data.filter(
        item =>
          item.linkedin_posted?.toLowerCase() ===
          "yes"
      ).length;

    setStats({
      meetings,
      posts,
      approvals,
      published
    });

    setChartData([
      {
        name: "Meetings",
        value: meetings
      },
      {
        name: "Posts",
        value: posts
      },
      {
        name: "Approved",
        value: approvals
      },
      {
        name: "Published",
        value: published
      }
    ]);
  }

  return (
    <div className="main">

      <h1 className="page-title">
        Telegram Workflow Dashboard
      </h1>

      <p className="subtitle">
        Monitor your content approval workflow.
      </p>

      {/* TOP CARDS */}

      <div className="stats-grid">

        <div className="card card1">
          <h4>Meetings Scheduled</h4>
          <h1>{stats.meetings}</h1>
        </div>

        <div className="card card2">
          <h4>Posts Generated</h4>
          <h1>{stats.posts}</h1>
        </div>

        <div className="card card3">
          <h4>Approved Posts</h4>
          <h1>{stats.approvals}</h1>
        </div>

        <div className="card card4">
          <h4>Published Posts</h4>
          <h1>{stats.published}</h1>
        </div>

      </div>

      {/* INSIGHTS */}

      <div className="dashboard-section">

        <div className="insight-card">

          <h2>📩 Workflow Insights</h2>

          <ul>

            <li>
              {stats.meetings} meetings scheduled.
            </li>

            <li>
              {stats.posts} posts generated.
            </li>

            <li>
              {stats.approvals} posts approved.
            </li>

            <li>
              {stats.published} posts published.
            </li>

          </ul>

        </div>

        <div className="activity-card">

          <h2>📊 Performance Summary</h2>

          <div className="progress-box">

            <span>
              Posts Generated ({stats.posts})
            </span>

            <div className="progress">

              <div
                className="progress-fill"
                style={{
                  width: `${Math.min(
                    stats.posts * 20,
                    100
                  )}%`
                }}
              />

            </div>

          </div>

          <div className="progress-box">

            <span>
              Approved Posts ({stats.approvals})
            </span>

            <div className="progress">

              <div
                className="progress-fill purple"
                style={{
                  width: `${Math.min(
                    stats.approvals * 20,
                    100
                  )}%`
                }}
              />

            </div>

          </div>

          <div className="progress-box">

            <span>
              Published Posts ({stats.published})
            </span>

            <div className="progress">

              <div
                className="progress-fill"
                style={{
                  width: `${Math.min(
                    stats.published * 20,
                    100
                  )}%`
                }}
              />

            </div>

          </div>

        </div>

      </div>

      {/* PREMIUM GRAPH */}

      <div className="chart-box">

        <h2 style={{ marginBottom: "25px" }}>
          🚀 Workflow Performance
        </h2>

        <ResponsiveContainer
          width="100%"
          height={420}
        >

          <AreaChart data={chartData}>

            <defs>

              <linearGradient
                id="telegramGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >

                <stop
                  offset="5%"
                  stopColor="#8B5CF6"
                  stopOpacity={0.8}
                />

                <stop
                  offset="95%"
                  stopColor="#8B5CF6"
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
              tick={{
                fill: "#CBD5E1"
              }}
            />

            <YAxis
              stroke="#94A3B8"
              tick={{
                fill: "#CBD5E1"
              }}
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
              stroke="#8B5CF6"
              strokeWidth={4}
              fill="url(#telegramGradient)"

              dot={{
                fill: "#8B5CF6",
                stroke: "#fff",
                strokeWidth: 2,
                r: 8
              }}

              activeDot={{
                r: 10,
                fill: "#EC4899"
              }}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default Telegram;