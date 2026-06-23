import "../style/dashboard.css";

function Settings() {
  return (
    <div className="main">

      <h1 className="page-title">Settings</h1>

      <div className="settings-box">

        <div className="setting-card">
          <h3>LinkedIn</h3>
          <p>Connected</p>
        </div>

        <div className="setting-card">
          <h3>Telegram</h3>
          <p>Connected</p>
        </div>

        <div className="setting-card">
          <h3>Supabase</h3>
          <p>Connected</p>
        </div>

      </div>

    </div>
  );
}

export default Settings;