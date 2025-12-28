"use client";
import { useState } from "react";

export default function Home() {
    const [url, setUrl] = useState("");
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [view, setView] = useState("home");

    async function handleDownload() {
        if (!url) return;
        setLoading(true);
        setError("");
        try {
            const res = await fetch("/api/download", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ url })
            });
            const json = await res.json();
            if (json.success) {
                setData(json);
                setView("result");
            } else {
                setError("Video tidak ditemukan. Pastikan link TikTok valid.");
            }
        } catch (e) {
            setError("Gagal menghubungi server. Coba lagi.");
        }
        setLoading(false);
    }

    async function handlePaste() {
        try {
            const text = await navigator.clipboard.readText();
            setUrl(text);
        } catch (e) {
            alert("Izinkan akses clipboard untuk fitur paste");
        }
    }

    function formatDuration(sec) {
        if (!sec) return "00:00";
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }

    function formatSize(bytes) {
        if (!bytes) return "0 MB";
        return (bytes / 1024 / 1024).toFixed(1) + " MB";
    }

    // HOME SCREEN
    if (view === "home") {
        return (
            <div style={styles.container}>
                <style>{globalStyles}</style>

                {/* Header */}
                <header style={styles.header}>
                    <div style={styles.logo}>
                        <div style={styles.logoCircle}>⬇</div>
                        <span style={styles.logoText}>TikTok Downloader <span style={styles.pro}>PRO</span></span>
                    </div>
                    <button style={styles.settingsBtn}>⚙️</button>
                </header>

                {/* Hero */}
                <div style={styles.hero}>
                    <div style={styles.cloudIconWrap}>
                        <div style={styles.cloudIcon}>
                            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="1.5">
                                <path d="M12 16v-8m0 0l-3 3m3-3l3 3" />
                                <path d="M20 16.7A6 6 0 0016 6a6 6 0 00-11.18 2A5 5 0 105 18h11a5 5 0 004-9.3z" />
                            </svg>
                        </div>
                    </div>
                    <h1 style={styles.title}>Paste & Download</h1>
                    <p style={styles.subtitle}>Copy the link from TikTok and paste it below to save without watermark.</p>
                </div>

                {/* Input */}
                <div style={styles.inputBox}>
                    <span style={styles.linkIcon}>🔗</span>
                    <input
                        style={styles.input}
                        placeholder="https://vm.tiktok.com/..."
                        value={url}
                        onChange={(e) => { setUrl(e.target.value); setError(""); }}
                        onKeyDown={(e) => e.key === "Enter" && handleDownload()}
                    />
                    <button style={styles.pasteBtn} onClick={handlePaste}>
                        <span>📋</span> Paste
                    </button>
                </div>

                {/* Error */}
                {error && <div style={styles.errorBox}>{error}</div>}

                {/* Badges */}
                <div style={styles.badges}>
                    <span style={styles.badgeGreen}>
                        <span style={styles.badgeDot}></span> No Watermark
                    </span>
                    <span style={styles.badgeGray}>
                        <span>🎬</span> HD Video
                    </span>
                    <span style={styles.badgeGray}>
                        <span>♪</span> Audio Only
                    </span>
                </div>

                {/* Download Button */}
                <button
                    style={{ ...styles.downloadBtn, ...(loading ? styles.downloadBtnLoading : {}) }}
                    onClick={handleDownload}
                    disabled={loading || !url}
                >
                    {loading ? (
                        <><span className="spin">⏳</span> Processing...</>
                    ) : (
                        <><span>⬇</span> Download Video</>
                    )}
                </button>

                {/* Recent Downloads */}
                <div style={styles.recentSection}>
                    <div style={styles.recentHeader}>
                        <span style={styles.recentTitle}>Recent Downloads</span>
                        <span style={styles.viewAll}>View All</span>
                    </div>
                    <div style={styles.recentEmpty}>
                        <span style={styles.emptyIcon}>📭</span>
                        <p>No recent downloads yet</p>
                    </div>
                </div>

                {/* Ad Space */}
                <div style={styles.adSpace}>
                    <span style={styles.adLabel}>AD</span>
                    <div>Advertisement Space</div>
                </div>

                {/* Bottom Nav */}
                <nav style={styles.bottomNav}>
                    <button style={{ ...styles.navItem, ...styles.navActive }}>
                        <span>🏠</span>
                    </button>
                    <button style={styles.navItem}><span>🕐</span></button>
                    <button style={styles.navItem}><span>📁</span></button>
                    <button style={styles.navItem}><span>👤</span></button>
                </nav>
            </div>
        );
    }

    // RESULT SCREEN
    return (
        <div style={styles.container}>
            <style>{globalStyles}</style>

            {/* Header */}
            <header style={styles.resultHeader}>
                <button style={styles.backBtn} onClick={() => { setView("home"); setData(null); }}>
                    ←
                </button>
                <span style={styles.resultTitle}>Download Result</span>
                <div style={{ width: 40 }}></div>
            </header>

            {/* Video Card */}
            <div style={styles.videoCard}>
                <div style={styles.thumbnailWrap}>
                    <img src={data.cover} alt="Video" style={styles.thumbnail} />
                    <div style={styles.overlay}></div>
                    <span style={styles.durationBadge}>{formatDuration(data.duration)}</span>
                    <span style={styles.sizeBadge}>{formatSize(data.size)}</span>
                </div>
            </div>

            {/* Author Info */}
            <div style={styles.authorBox}>
                <img src={data.author?.avatar || "https://via.placeholder.com/44"} alt="" style={styles.avatar} />
                <div style={styles.authorInfo}>
                    <span style={styles.authorName}>@{data.author?.username || "tiktok_creator"}</span>
                    <span style={styles.authorMusic}>Original Sound - @{data.author?.username}</span>
                </div>
            </div>

            {/* Title */}
            <p style={styles.videoTitle}>
                {data.title || "Video from TikTok"}
            </p>

            {/* Download Buttons */}
            <a href={data.video_hd} target="_blank" rel="noreferrer" style={styles.primaryDownload}>
                <span style={styles.dlIcon}>⬇</span>
                <div style={styles.dlContent}>
                    <div style={styles.dlText}>Download No Watermark</div>
                    <div style={styles.dlSub}>MP4 • High Quality</div>
                </div>
            </a>

            <a href={data.video_wm} target="_blank" rel="noreferrer" style={styles.secondaryDownload}>
                <span>🎬</span>
                <span style={styles.sdText}>Download With Watermark</span>
                <span style={styles.arrow}>›</span>
            </a>

            <a href={data.audio} target="_blank" rel="noreferrer" style={styles.secondaryDownload}>
                <span>♪</span>
                <span style={styles.sdText}>Download Audio Only (MP3)</span>
                <span style={styles.arrow}>›</span>
            </a>

            {/* Ad Space */}
            <div style={styles.adSpaceResult}>
                <span style={styles.adLabel}>AD</span>
                <div>Advertisement Space</div>
                <div style={styles.adSub}>Support us by viewing ads</div>
            </div>

            {/* New Download */}
            <button style={styles.newDownload} onClick={() => { setView("home"); setData(null); setUrl(""); }}>
                Download another video
            </button>
        </div>
    );
}

const globalStyles = `
  * { box-sizing: border-box; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .spin { display: inline-block; animation: spin 1s linear infinite; }
  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
  @keyframes glow {
    0%, 100% { box-shadow: 0 0 20px rgba(34, 197, 94, 0.3); }
    50% { box-shadow: 0 0 40px rgba(34, 197, 94, 0.6); }
  }
`;

const styles = {
    container: {
        minHeight: "100vh",
        background: "linear-gradient(180deg, #0c1f15 0%, #081510 100%)",
        color: "#fff",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        paddingBottom: 100
    },
    // Header
    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "18px 20px",
        borderBottom: "1px solid rgba(34, 197, 94, 0.1)"
    },
    logo: { display: "flex", alignItems: "center", gap: 10 },
    logoCircle: {
        width: 32,
        height: 32,
        background: "#22c55e",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 14
    },
    logoText: { fontSize: 15, fontWeight: 600, letterSpacing: -0.3 },
    pro: { color: "#22c55e", fontWeight: 700 },
    settingsBtn: {
        background: "rgba(255,255,255,0.05)",
        border: "none",
        borderRadius: 8,
        width: 36,
        height: 36,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 18,
        cursor: "pointer"
    },
    // Hero
    hero: { textAlign: "center", padding: "30px 20px 20px" },
    cloudIconWrap: {
        width: 100,
        height: 100,
        margin: "0 auto 20px",
        background: "radial-gradient(circle, rgba(34,197,94,0.15) 0%, transparent 70%)",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        animation: "glow 3s ease-in-out infinite"
    },
    cloudIcon: { opacity: 0.9 },
    title: { fontSize: 26, fontWeight: 700, margin: "0 0 10px", letterSpacing: -0.5 },
    subtitle: { color: "#6b7280", fontSize: 14, lineHeight: 1.6, maxWidth: 280, margin: "0 auto" },
    // Input
    inputBox: {
        display: "flex",
        alignItems: "center",
        background: "rgba(255,255,255,0.03)",
        margin: "25px 20px",
        borderRadius: 14,
        padding: "4px 6px 4px 16px",
        border: "1px solid rgba(34, 197, 94, 0.2)",
        transition: "all 0.2s"
    },
    linkIcon: { fontSize: 16, opacity: 0.5 },
    input: {
        flex: 1,
        background: "none",
        border: "none",
        color: "#9ca3af",
        fontSize: 14,
        padding: "14px 12px",
        outline: "none"
    },
    pasteBtn: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        background: "transparent",
        border: "none",
        color: "#22c55e",
        fontWeight: 600,
        cursor: "pointer",
        fontSize: 14,
        padding: "10px 14px",
        borderRadius: 10,
        transition: "all 0.2s"
    },
    // Error
    errorBox: {
        background: "rgba(239, 68, 68, 0.1)",
        border: "1px solid rgba(239, 68, 68, 0.3)",
        color: "#fca5a5",
        margin: "0 20px 15px",
        padding: "12px 16px",
        borderRadius: 10,
        fontSize: 13,
        textAlign: "center"
    },
    // Badges
    badges: { display: "flex", justifyContent: "center", gap: 8, margin: "0 20px 20px", flexWrap: "wrap" },
    badgeGreen: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        background: "transparent",
        border: "1px solid #22c55e",
        borderRadius: 20,
        padding: "8px 14px",
        fontSize: 12,
        color: "#22c55e",
        fontWeight: 500
    },
    badgeDot: {
        width: 6,
        height: 6,
        background: "#22c55e",
        borderRadius: "50%"
    },
    badgeGray: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 20,
        padding: "8px 14px",
        fontSize: 12,
        color: "#9ca3af"
    },
    // Download Button
    downloadBtn: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        width: "calc(100% - 40px)",
        margin: "20px auto",
        padding: "18px",
        background: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
        color: "#000",
        border: "none",
        borderRadius: 14,
        fontSize: 16,
        fontWeight: 700,
        cursor: "pointer",
        boxShadow: "0 4px 20px rgba(34, 197, 94, 0.3)",
        transition: "all 0.2s"
    },
    downloadBtnLoading: {
        opacity: 0.7,
        cursor: "not-allowed"
    },
    // Recent
    recentSection: { margin: "35px 20px 20px" },
    recentHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 15 },
    recentTitle: { fontWeight: 600, fontSize: 16 },
    viewAll: { color: "#22c55e", fontSize: 13, cursor: "pointer" },
    recentEmpty: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px 20px",
        color: "#4b5563"
    },
    emptyIcon: { fontSize: 40, marginBottom: 10, opacity: 0.5 },
    // Ad
    adSpace: {
        position: "relative",
        background: "rgba(255,255,255,0.02)",
        margin: "20px",
        padding: "40px 20px",
        borderRadius: 16,
        textAlign: "center",
        color: "#4b5563",
        fontSize: 14,
        border: "1px dashed rgba(255,255,255,0.1)"
    },
    adSpaceResult: {
        position: "relative",
        background: "rgba(255,255,255,0.02)",
        margin: "25px 20px",
        padding: "35px 20px",
        borderRadius: 16,
        textAlign: "center",
        color: "#4b5563",
        fontSize: 14,
        border: "1px dashed rgba(255,255,255,0.1)"
    },
    adLabel: {
        position: "absolute",
        top: 10,
        right: 12,
        fontSize: 10,
        color: "#6b7280",
        background: "rgba(255,255,255,0.05)",
        padding: "2px 6px",
        borderRadius: 4
    },
    adSub: { fontSize: 12, marginTop: 6, color: "#6b7280" },
    // Bottom Nav
    bottomNav: {
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "space-around",
        background: "rgba(12, 31, 21, 0.95)",
        backdropFilter: "blur(10px)",
        padding: "14px 0 24px",
        borderTop: "1px solid rgba(34, 197, 94, 0.1)"
    },
    navItem: {
        background: "none",
        border: "none",
        color: "#4b5563",
        fontSize: 22,
        cursor: "pointer",
        padding: "8px 20px",
        transition: "all 0.2s"
    },
    navActive: { color: "#22c55e" },
    // Result Header
    resultHeader: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "18px 20px",
        borderBottom: "1px solid rgba(34, 197, 94, 0.1)"
    },
    backBtn: {
        background: "none",
        border: "none",
        color: "#fff",
        fontSize: 28,
        cursor: "pointer",
        padding: "0 10px"
    },
    resultTitle: { fontSize: 17, fontWeight: 600 },
    // Video Card
    videoCard: { margin: "20px" },
    thumbnailWrap: { position: "relative", borderRadius: 20, overflow: "hidden" },
    thumbnail: { width: "100%", display: "block", aspectRatio: "9/16", objectFit: "cover" },
    overlay: {
        position: "absolute",
        inset: 0,
        background: "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, transparent 30%, transparent 70%, rgba(0,0,0,0.5) 100%)"
    },
    durationBadge: {
        position: "absolute",
        top: 16,
        left: 16,
        background: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(4px)",
        padding: "6px 12px",
        borderRadius: 8,
        fontSize: 13,
        fontWeight: 500
    },
    sizeBadge: {
        position: "absolute",
        top: 16,
        left: 76,
        background: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(4px)",
        padding: "6px 12px",
        borderRadius: 8,
        fontSize: 13,
        fontWeight: 500
    },
    // Author
    authorBox: {
        display: "flex",
        alignItems: "center",
        gap: 14,
        margin: "20px 20px 15px"
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: "50%",
        border: "2px solid rgba(34, 197, 94, 0.3)",
        objectFit: "cover"
    },
    authorInfo: { display: "flex", flexDirection: "column", gap: 2 },
    authorName: { fontWeight: 600, fontSize: 15 },
    authorMusic: { color: "#6b7280", fontSize: 12 },
    videoTitle: {
        margin: "0 20px 20px",
        fontSize: 14,
        color: "#9ca3af",
        lineHeight: 1.6,
        display: "-webkit-box",
        WebkitLineClamp: 2,
        WebkitBoxOrient: "vertical",
        overflow: "hidden"
    },
    // Primary Download
    primaryDownload: {
        display: "flex",
        alignItems: "center",
        gap: 14,
        margin: "0 20px 12px",
        padding: "18px 20px",
        background: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
        borderRadius: 16,
        textDecoration: "none",
        color: "#000",
        boxShadow: "0 4px 20px rgba(34, 197, 94, 0.25)"
    },
    dlIcon: { fontSize: 20 },
    dlContent: { flex: 1 },
    dlText: { fontWeight: 700, fontSize: 16 },
    dlSub: { fontSize: 12, opacity: 0.7, marginTop: 2 },
    // Secondary Download
    secondaryDownload: {
        display: "flex",
        alignItems: "center",
        gap: 14,
        margin: "0 20px 10px",
        padding: "16px 18px",
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 14,
        textDecoration: "none",
        color: "#fff"
    },
    sdText: { flex: 1, fontSize: 14 },
    arrow: { fontSize: 24, color: "#6b7280" },
    // New Download
    newDownload: {
        display: "block",
        width: "100%",
        background: "none",
        border: "none",
        color: "#22c55e",
        textAlign: "center",
        padding: "20px",
        fontSize: 14,
        fontWeight: 600,
        cursor: "pointer"
    }
};
