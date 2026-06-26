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
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {

    fetchTelegramData();

    const interval = setInterval(() => {
      fetchTelegramData();
    }, 10000);

    return () => clearInterval(interval);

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

    // STATS

    const meetings = data.filter(
      item => item.meeting_date !== null
    ).length;

    const posts = data.filter(
      item =>
        item.post_generated?.toLowerCase() === "yes"
    ).length;

    const approvals = data.filter(
      item =>
        item.approval_status?.toLowerCase() === "yes"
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

    // FETCH IMAGES FROM STORAGE

    const { data: files, error: storageError } =
      await supabase.storage
        .from("linkedin_post")
        .list("", {
          limit: 100,
          sortBy: {
            column: "name",
            order: "desc"
          }
        });

    if (storageError) {
      console.log(storageError);
      return;
    }

    if (!files || files.length === 0) {
      setPostImages([]);
      return;
    }

    const imageUrls = files.map(file => {

      const {
        data: { publicUrl }
      } = supabase.storage
        .from("linkedin_post")
        .getPublicUrl(file.name);

      // MATCH IMAGE WITH TABLE ROW USING EMAIL

      const matchedPost = data.find(
        row =>
          row.email &&
          file.name.includes(row.email)
      );

      return {
        name: file.name,
        url: publicUrl,
        postText:
          matchedPost?.post_text ||
          "No post text available",

        clientName:
          matchedPost?.client_name ||
          "Unknown Client"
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

      {/* CHART */}

      <div className="chart-box">

        <h2>🚀 Workflow Performance</h2>

        <ResponsiveContainer
          width="100%"
          height={400}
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
            />

            <XAxis dataKey="name" />

            <YAxis />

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

      {/* IMAGES */}

      <div className="table-container">

        <h2>
          🖼️ Generated LinkedIn Posts
        </h2>

        {postImages.length === 0 ? (

          <p>No images found.</p>

        ) : (

          <div className="post-grid">

            {postImages.map((post, index) => (

              <div
                key={index}
                className="post-card"
                onClick={() =>
                  setSelectedPost(post)
                }
              >

                <img
                  src={post.url}
                  alt={post.name}
                />

                <p>{post.clientName}</p>

              </div>

            ))}

          </div>

        )}

      </div>

      {/* MODAL */}

      {selectedPost && (

        <div
          className="modal-overlay"
          onClick={() =>
            setSelectedPost(null)
          }
        >

          <div
            className="modal-content"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <button
              className="close-btn"
              onClick={() =>
                setSelectedPost(null)
              }
            >
              ✕
            </button>

            <img
              src={selectedPost.url}
              alt={selectedPost.name}
              className="modal-image"
            />

            <h2>
              {selectedPost.clientName}
            </h2>

            <div className="post-text-box">

              {selectedPost.postText}

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Telegram;