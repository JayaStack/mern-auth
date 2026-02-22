import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import styles from "./Dashboard.module.css";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  // Format date nicely
  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Get initials from name
  const getInitials = (name = "") =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

  return (
    <div className={styles.pageWrapper}>
      {/* Navbar */}
      <header className={styles.navbar}>
        <div className={styles.navBrand}>🔐 MERN Auth</div>
        <button onClick={handleLogout} className={styles.logoutBtn}>
          Sign Out
        </button>
      </header>

      {/* Main Content */}
      <main className={styles.main}>
        {/* Welcome Banner */}
        <div className={styles.welcomeBanner}>
          <div className={styles.avatar}>{getInitials(user?.name)}</div>
          <div className={styles.welcomeText}>
            <h1 className={styles.welcomeTitle}>
              Welcome back, {user?.name?.split(" ")[0]}! 👋
            </h1>
            <p className={styles.welcomeSubtitle}>
              You're successfully authenticated.
            </p>
          </div>
        </div>

        {/* Info Cards Grid */}
        <div className={styles.cardGrid}>
          <div className={styles.infoCard}>
            <div className={styles.infoCardIcon}>👤</div>
            <div className={styles.infoCardContent}>
              <span className={styles.infoCardLabel}>Full Name</span>
              <span className={styles.infoCardValue}>{user?.name || "—"}</span>
            </div>
          </div>

          <div className={styles.infoCard}>
            <div className={styles.infoCardIcon}>✉️</div>
            <div className={styles.infoCardContent}>
              <span className={styles.infoCardLabel}>Email Address</span>
              <span className={styles.infoCardValue}>{user?.email || "—"}</span>
            </div>
          </div>

          <div className={styles.infoCard}>
            <div className={styles.infoCardIcon}>📅</div>
            <div className={styles.infoCardContent}>
              <span className={styles.infoCardLabel}>Member Since</span>
              <span className={styles.infoCardValue}>
                {formatDate(user?.createdAt)}
              </span>
            </div>
          </div>

          <div className={styles.infoCard}>
            <div className={styles.infoCardIcon}>🛡️</div>
            <div className={styles.infoCardContent}>
              <span className={styles.infoCardLabel}>Account Status</span>
              <span className={`${styles.infoCardValue} ${styles.statusActive}`}>
                ● Active
              </span>
            </div>
          </div>
        </div>

        {/* Tech Stack Section */}
        <div className={styles.techSection}>
          <h2 className={styles.techTitle}>Built With</h2>
          <div className={styles.techBadges}>
            {["MongoDB", "Express.js", "React (Vite)", "Node.js", "JWT", "bcryptjs"].map(
              (tech) => (
                <span key={tech} className={styles.techBadge}>
                  {tech}
                </span>
              )
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
