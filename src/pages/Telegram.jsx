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
  const [postImages, setPostImages] = useState([]);

  useEffect(() => {
    fetchTelegramData();
  }, []);

  async function fetchTelegramData() {
    // FETCH CLIENT DATA

    const { data, error } = await supabase
      .from("clients")
      .select("*");

    if (error) {
      console.log(error);
      return;
    }

    const meetings = data.filter(
      item => item.meeting_date !== null
    ).length;

    const posts = data.filter(
      item =>
        item.post_generated?.toLowerCase() === "yes"
    ).length;

    const approvals = data.filter(
      item =>
        item.approval_status?.toLowerCase() ===
        "approved"
    ).length;

    const published = data.filter(
      item =>
        item.linkedin_posted?.toLowerCase() === "yes"
    ).length;

    setStats({
      meetings,
      posts,
      approvals,
      published
    });

    setChartData([
      { name: "Meetings", value: meetings },
      { name: "Posts", value: posts },
      { name: "Approved", value: approvals },
      { name: "Published", value: published }
    ]);

    // FETCH STORAGE IMAGES

    const { data: files, error: fileError } =
      await supabase.storage
        .from("linkedin_post")
        .list();

    if (fileError) {
      console.log(fileError);
      return;
    }

    const imageUrls = files.map(file => {
      const { data } = supabase.storage
        .from("linkedin_post")
        .getPublicUrl(file.name);

      return {
        name: file.name,
        url: data.publicUrl
      };
    });

    setPostImages(imageUrls);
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
            <li>{stats.meetings} meetings scheduled.</li>
            <li>{stats.posts} posts generated.</li>
            <li>{stats.approvals} posts approved.</li>
            <li>{stats.published} posts published.</li>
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

      {/* GRAPH */}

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
            />

            <YAxis stroke="#94A3B8" />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="value"
              stroke="#8B5CF6"
              strokeWidth={4}
              fill="url(#telegramGradient)"
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

      {/* GENERATED POSTS */}

      <div className="table-container">

        <h2 style={{ marginBottom: "25px" }}>
          🖼️ Generated LinkedIn Posts
        </h2>

        {postImages.length === 0 ? (
          <p>No images found.</p>
        ) : (

          <div className="post-grid">

            {postImages.map((post, index) => (

              <div
                className="post-card"
                key={index}
              >

                <img
                  src={post.url}
                  alt={post.name}
                />

                <p>{post.name}</p>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default Telegram;