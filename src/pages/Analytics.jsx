import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

import {
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  Legend,
  PieChart,
  Pie,
  Cell,
  Tooltip
} from "recharts";

function Analytics() {

  const [linkedinData, setLinkedinData] = useState([]);
  const [telegramData, setTelegramData] = useState([]);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  async function fetchAnalytics() {

    const { data: clientData } = await supabase
      .from("clients")
      .select("*");

    const { data: linkedin } = await supabase
      .from("Linkedin_engagement")
      .select("*");

    const connections =
      linkedin?.filter(
        x => x.connection_sent?.toLowerCase() === "yes"
      ).length || 0;

    const messages =
      linkedin?.filter(
        x => x.message_sent?.toLowerCase() === "yes"
      ).length || 0;

    const comments =
      linkedin?.filter(
        x => x.comment_added?.toLowerCase() === "yes"
      ).length || 0;

    const likes =
      linkedin?.filter(
        x => x.post_liked?.toLowerCase() === "yes"
      ).length || 0;

    setLinkedinData([
      {
        name: "Connections",
        value: connections,
        fill: "#00E5FF"
      },
      {
        name: "Messages",
        value: messages,
        fill: "#8B5CF6"
      },
      {
        name: "Comments",
        value: comments,
        fill: "#14F195"
      },
      {
        name: "Likes",
        value: likes,
        fill: "#F59E0B"
      }
    ]);

    const meetings =
      clientData?.filter(
        x => x.meeting_date !== null
      ).length || 0;

    const posts =
      clientData?.filter(
        x =>
          x.post_generated?.toLowerCase() === "yes"
      ).length || 0;

    const approved =
      clientData?.filter(
        x =>
          x.approval_status?.toLowerCase() ===
          "approved"
      ).length || 0;

    const published =
      clientData?.filter(
        x =>
          x.linkedin_posted?.toLowerCase() ===
          "yes"
      ).length || 0;

    setTelegramData([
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
        value: approved
      },
      {
        name: "Published",
        value: published
      }
    ]);
  }

  const COLORS = [
    "#3B82F6",
    "#8B5CF6",
    "#14F195",
    "#F59E0B"
  ];

  return (
    <div className="main">

      <h1 className="page-title">
        Analytics Dashboard
      </h1>

      <p className="subtitle">
        Advanced insights and workflow performance
      </p>

      {/* LINKEDIN */}

      <div className="chart-box">

        <h2
          style={{
            marginBottom: "25px"
          }}
        >
          🔗 LinkedIn Performance
        </h2>

        <ResponsiveContainer
          width="100%"
          height={450}
        >

          <RadialBarChart
            innerRadius="20%"
            outerRadius="95%"
            data={linkedinData}
            startAngle={180}
            endAngle={0}
          >

            <RadialBar
              minAngle={15}
              label={{
                fill: "#fff",
                fontSize: 14
              }}
              background
              clockWise
              dataKey="value"
            />

            <Legend />

            <Tooltip />

          </RadialBarChart>

        </ResponsiveContainer>

      </div>


      {/* TELEGRAM */}

      <div className="chart-box">

        <h2
          style={{
            marginBottom: "25px"
          }}
        >
          📩 Telegram Workflow
        </h2>

        <ResponsiveContainer
          width="100%"
          height={450}
        >

          <PieChart>

            <Pie
              data={telegramData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={140}
              innerRadius={80}
              paddingAngle={5}
              label
            >

              {telegramData.map(
                (entry, index) => (
                  <Cell
                    key={index}
                    fill={
                      COLORS[
                        index % COLORS.length
                      ]
                    }
                  />
                )
              )}

            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default Analytics;