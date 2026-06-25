import { useState, useEffect } from "react";

const ACCENT = "#00C897";
const NAVY = "#1E3A5F";
const NAVY_LIGHT = "#2A4F7E";

const WorkflowDiagram = () => {
  const nodes = [
    { id: 1, label: "Telegram\nTrigger", icon: "📨", color: "#2196F3" },
    { id: 2, label: "Check\nMessage", icon: "🔀", color: "#FF9800" },
    { id: 3, label: "AI Agent\n(Gemini)", icon: "🤖", color: "#9C27B0" },
    { id: 4, label: "Send\nReply", icon: "✉️", color: ACCENT },
  ];

  return (
    <div style={{
      background: "#0D1B2A",
      borderRadius: 12,
      padding: "24px 16px",
      margin: "32px 0",
      overflowX: "auto",
    }}>
      <p style={{ color: "#64748B", fontSize: 11, fontFamily: "monospace", margin: "0 0 16px 0", letterSpacing: 2 }}>
        // WORKFLOW AUTOMATION — n8n
      </p>
      <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 480 }}>
        {nodes.map((node, i) => (
          <div key={node.id} style={{ display: "flex", alignItems: "center", flex: 1 }}>
            <div style={{
              background: "#1A2A3A",
              border: `1.5px solid ${node.color}`,
              borderRadius: 10,
              padding: "12px 10px",
              textAlign: "center",
              flex: 1,
              boxShadow: `0 0 14px ${node.color}33`,
            }}>
              <div style={{ fontSize: 22, marginBottom: 4 }}>{node.icon}</div>
              <div style={{
                color: "#E2E8F0",
                fontSize: 11,
                fontFamily: "monospace",
                whiteSpace: "pre-line",
                lineHeight: 1.4,
              }}>{node.label}</div>
            </div>
            {i < nodes.length - 1 && (
              <div style={{
                color: ACCENT,
                fontSize: 18,
                padding: "0 4px",
                opacity: 0.8,
              }}>→</div>
            )}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 12 }}>
        <div style={{
          background: "#1A2A3A",
          border: `1px dashed ${ACCENT}55`,
          borderRadius: 8,
          padding: "6px 16px",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: ACCENT, animation: "pulse 1.5s infinite" }} />
          <span style={{ color: ACCENT, fontSize: 11, fontFamily: "monospace" }}>ACTIVE · Berjalan 24/7</span>
        </div>
      </div>
    </div>
  );
};

const FeatureBadge = ({ icon, label }) => (
  <div style={{
    display: "flex",
    alignItems: "center",
    gap: 8,
    background: "#F0FDF9",
    border: `1px solid ${ACCENT}44`,
    borderRadius: 8,
    padding: "8px 14px",
    fontSize: 13,
    color: "#1A4A3A",
    fontFamily: "Inter, sans-serif",
  }}>
    <span style={{ fontSize: 16 }}>{icon}</span>
    <span>{label}</span>
  </div>
);

const InfoCard = ({ label, value, sub }) => (
  <div style={{
    borderLeft: `3px solid ${ACCENT}`,
    paddingLeft: 14,
    marginBottom: 20,
  }}>
    <div style={{ fontSize: 11, color: "#6B7280", fontFamily: "Inter, sans-serif", textTransform: "uppercase", letterSpacing: 1 }}>
      {label}
    </div>
    <div style={{ fontSize: 16, fontWeight: 700, color: NAVY, fontFamily: "Inter, sans-serif", marginTop: 2 }}>
      {value}
    </div>
    {sub && <div style={{ fontSize: 12, color: "#6B7280", fontFamily: "Inter, sans-serif", marginTop: 1 }}>{sub}</div>}
  </div>
);

const Quote = ({ text, author }) => (
  <blockquote style={{
    background: `linear-gradient(135deg, ${NAVY}08 0%, ${ACCENT}08 100%)`,
    borderLeft: `4px solid ${ACCENT}`,
    borderRadius: "0 10px 10px 0",
    padding: "20px 24px",
    margin: "32px 0",
    fontFamily: "Playfair Display, Georgia, serif",
    fontSize: 18,
    lineHeight: 1.7,
    color: "#1F2937",
    fontStyle: "italic",
  }}>
    "{text}"
    {author && (
      <footer style={{
        marginTop: 12,
        fontSize: 13,
        fontFamily: "Inter, sans-serif",
        fontStyle: "normal",
        color: "#6B7280",
        fontWeight: 600,
      }}>— {author}</footer>
    )}
  </blockquote>
);

const TechTag = ({ label }) => (
  <span style={{
    background: NAVY,
    color: "white",
    padding: "4px 10px",
    borderRadius: 4,
    fontSize: 12,
    fontFamily: "monospace",
    display: "inline-block",
    margin: "3px 3px 3px 0",
  }}>{label}</span>
);

const TimelineItem = ({ month, title, detail }) => (
  <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{
        width: 36, height: 36,
        borderRadius: "50%",
        background: NAVY,
        color: "white",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 10,
        fontWeight: 700,
        fontFamily: "Inter, sans-serif",
        flexShrink: 0,
      }}>{month}</div>
      <div style={{ flex: 1, width: 2, background: "#E5E7EB", margin: "4px 0" }} />
    </div>
    <div style={{ paddingTop: 6 }}>
      <div style={{ fontWeight: 600, fontSize: 14, color: NAVY, fontFamily: "Inter, sans-serif" }}>{title}</div>
      <div style={{ fontSize: 13, color: "#6B7280", fontFamily: "Inter, sans-serif", marginTop: 2 }}>{detail}</div>
    </div>
  </div>
);

export default function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerOpacity = Math.min(scrollY / 100, 1);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;1,700&family=Inter:wght@400;500;600;700&display=swap');
        
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        
        body {
          background: #F9FAFB;
          min-height: 100vh;
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes rotateBorder {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .hero-text { animation: fadeSlideUp 0.7s ease forwards; }
        .hero-text-delay { animation: fadeSlideUp 0.7s 0.15s ease forwards; opacity: 0; }
        .hero-text-delay2 { animation: fadeSlideUp 0.7s 0.3s ease forwards; opacity: 0; }

        p { line-height: 1.8; }

        /* === HERO AVATAR === */
        .hero-avatar-wrap {
          position: relative;
          width: 48px;
          height: 48px;
          flex-shrink: 0;
        }
        .hero-avatar-wrap::before {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: 50%;
          background: conic-gradient(#00C897, #2A4F7E, #00C897);
          animation: rotateBorder 3s linear infinite;
          z-index: 0;
        }
        .hero-avatar-wrap::after {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          background: conic-gradient(#00C89733, transparent, #00C89733);
          animation: rotateBorder 3s linear infinite reverse;
          z-index: 0;
          filter: blur(4px);
        }
        .hero-avatar-img {
          position: relative;
          z-index: 1;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          object-position: center top;
          border: 2px solid #0D1B2A;
          box-shadow: 0 0 16px rgba(0,200,151,0.4), 0 4px 12px rgba(0,0,0,0.4);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .hero-avatar-img:hover {
          transform: scale(1.08);
          box-shadow: 0 0 28px rgba(0,200,151,0.7), 0 6px 20px rgba(0,0,0,0.5);
        }

        /* === SIDEBAR AVATAR === */
        .sidebar-avatar-wrap {
          position: relative;
          width: 88px;
          height: 88px;
          margin: 0 auto 16px auto;
        }
        .sidebar-avatar-ring {
          position: absolute;
          inset: -3px;
          border-radius: 50%;
          background: conic-gradient(#00C897 0%, #1E3A5F 40%, #00C897 70%, #2A4F7E 100%);
          animation: rotateBorder 4s linear infinite;
          z-index: 0;
        }
        .sidebar-avatar-glow {
          position: absolute;
          inset: -8px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0,200,151,0.25) 0%, transparent 70%);
          z-index: 0;
          animation: pulse 2.5s ease-in-out infinite;
        }
        .sidebar-avatar-img {
          position: relative;
          z-index: 1;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          object-position: center top;
          border: 3px solid white;
          box-shadow: 0 4px 20px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,200,151,0.2);
          transition: transform 0.35s cubic-bezier(.34,1.56,.64,1), box-shadow 0.35s ease;
        }
        .sidebar-avatar-img:hover {
          transform: scale(1.06) translateY(-2px);
          box-shadow: 0 8px 32px rgba(0,200,151,0.3), 0 4px 16px rgba(0,0,0,0.2);
        }

        @media (max-width: 768px) {
          .layout-cols { flex-direction: column !important; }
          .sidebar { width: 100% !important; min-width: unset !important; }
        }
      `}</style>

      {/* STICKY NAV */}
      <nav style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 100,
        background: `rgba(30,58,95,${headerOpacity})`,
        backdropFilter: "blur(8px)",
        borderBottom: headerOpacity > 0.5 ? `1px solid ${ACCENT}33` : "none",
        transition: "all 0.3s",
        padding: "12px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 28, height: 28,
            background: ACCENT,
            borderRadius: 6,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 14,
          }}>📰</div>
          <span style={{
            color: "white",
            fontFamily: "Inter, sans-serif",
            fontWeight: 700,
            fontSize: 14,
            opacity: headerOpacity,
            transition: "opacity 0.3s",
          }}>News of Internship</span>
        </div>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          {["Teknologi", "Pemerintahan", "Inovasi"].map(cat => (
            <span key={cat} style={{
              color: "rgba(255,255,255,0.7)",
              fontSize: 12,
              fontFamily: "Inter, sans-serif",
              cursor: "pointer",
              fontWeight: 500,
            }}>{cat}</span>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <div style={{
        background: `linear-gradient(160deg, ${NAVY} 0%, #0D1B2A 100%)`,
        padding: "100px 24px 60px",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* decorative grid */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `linear-gradient(${ACCENT}08 1px, transparent 1px), linear-gradient(90deg, ${ACCENT}08 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }} />

        <div style={{ maxWidth: 800, margin: "0 auto", position: "relative" }}>
          {/* CATEGORY EYEBROW */}
          <div className="hero-text" style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
            <span style={{
              background: ACCENT,
              color: "white",
              padding: "4px 12px",
              borderRadius: 4,
              fontSize: 11,
              fontFamily: "Inter, sans-serif",
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: "uppercase",
            }}>🎓 MAGANG BERDAMPAK</span>
            <span style={{
              border: `1px solid ${ACCENT}55`,
              color: ACCENT,
              padding: "4px 12px",
              borderRadius: 4,
              fontSize: 11,
              fontFamily: "Inter, sans-serif",
              letterSpacing: 1,
            }}>INOVASI DIGITAL</span>
            <span style={{
              border: `1px solid rgba(255,255,255,0.2)`,
              color: "rgba(255,255,255,0.6)",
              padding: "4px 12px",
              borderRadius: 4,
              fontSize: 11,
              fontFamily: "Inter, sans-serif",
            }}>Surabaya · Juni 2026</span>
          </div>

          {/* HEADLINE */}
          <h1 className="hero-text-delay" style={{
            fontFamily: "Playfair Display, Georgia, serif",
            fontSize: "clamp(28px, 5vw, 52px)",
            fontWeight: 800,
            color: "white",
            lineHeight: 1.2,
            marginBottom: 20,
          }}>
            Mahasiswa UNESA Rancang Chatbot AI<br />
            <span style={{ color: ACCENT }}>24 Jam</span> untuk Layanan Pengaduan<br />
            Kementerian PUPR
          </h1>

          {/* LEAD */}
          <p className="hero-text-delay2" style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 17,
            color: "rgba(255,255,255,0.75)",
            maxWidth: 640,
            lineHeight: 1.7,
            marginBottom: 28,
          }}>
            Raihan Syaputra Fikri, mahasiswa S1 Teknik Informatika angkatan 2023, berhasil 
            membangun sistem chatbot berbasis Gemini AI dan workflow automation n8n yang 
            kini melayani pengaduan publik Balai Besar Wilayah Sungai Brantas secara otomatis.
          </p>

          {/* BYLINE */}
          <div className="hero-text-delay2" style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 14,
            paddingTop: 20,
            borderTop: "1px solid rgba(255,255,255,0.1)",
            flexWrap: "wrap",
          }}>
            {/* Author info */}
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div className="hero-avatar-wrap">
                <img src="/profile.png" alt="Raihan Syaputra Fikri" className="hero-avatar-img" />
              </div>
              <div>
                <div style={{ fontFamily: "Inter, sans-serif", color: "white", fontWeight: 600, fontSize: 14 }}>
                  Raihan Syaputra Fikri · NIM 23051204057
                </div>
                <div style={{ fontFamily: "Inter, sans-serif", color: "rgba(255,255,255,0.5)", fontSize: 12 }}>
                  S1 Teknik Informatika, Fakultas Teknik — Universitas Negeri Surabaya
                </div>
              </div>
            </div>
            {/* Institution Logos */}
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 10,
                padding: "6px 12px",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}>
                <img
                  src="/logo_unesa.png"
                  alt="Logo UNESA"
                  style={{ height: 32, width: "auto", objectFit: "contain", filter: "brightness(0) invert(1)" }}
                />
                <span style={{ fontFamily: "Inter, sans-serif", color: "rgba(255,255,255,0.7)", fontSize: 10, fontWeight: 600, letterSpacing: 0.5 }}>UNESA</span>
              </div>
              <div style={{ color: "rgba(255,255,255,0.2)", fontSize: 16 }}>×</div>
              <div style={{
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 10,
                padding: "6px 12px",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}>
                <img
                  src="/logo_pu.png"
                  alt="Logo Kementerian PUPR"
                  style={{ height: 32, width: "auto", objectFit: "contain", filter: "brightness(0) invert(1)" }}
                />
                <span style={{ fontFamily: "Inter, sans-serif", color: "rgba(255,255,255,0.7)", fontSize: 10, fontWeight: 600, letterSpacing: 0.5 }}>Kemen. PUPR</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main style={{ maxWidth: 960, margin: "0 auto", padding: "48px 24px" }}>
        <div className="layout-cols" style={{ display: "flex", gap: 48, alignItems: "flex-start" }}>

          {/* ARTICLE BODY */}
          <article style={{ flex: 1, minWidth: 0 }}>

            {/* INSTITUTION LOGO BANNER */}
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              background: "linear-gradient(135deg, #F8FAFF 0%, #EEF4FF 100%)",
              border: "1px solid #E2EBF9",
              borderRadius: 14,
              padding: "16px 24px",
              marginBottom: 32,
              flexWrap: "wrap",
            }}>
              {/* UNESA */}
              <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 180 }}>
                <div style={{
                  width: 56, height: 56,
                  background: "white",
                  borderRadius: 12,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                  flexShrink: 0,
                  padding: 4,
                }}>
                  <img src="/logo_unesa.png" alt="Logo UNESA" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                </div>
                <div>
                  <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 700, color: NAVY, letterSpacing: 0.5, textTransform: "uppercase" }}>Universitas Negeri Surabaya</div>
                  <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#6B7280", marginTop: 1 }}>Fakultas Teknik · S1 Teknik Informatika</div>
                </div>
              </div>
              {/* Divider */}
              <div style={{ width: 1, height: 40, background: "#D1DBF0", flexShrink: 0 }} />
              {/* PUPR */}
              <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 180 }}>
                <div style={{
                  width: 56, height: 56,
                  background: "white",
                  borderRadius: 12,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                  flexShrink: 0,
                  padding: 4,
                }}>
                  <img src="/logo_pu.png" alt="Logo Kementerian PUPR" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                </div>
                <div>
                  <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 700, color: NAVY, letterSpacing: 0.5, textTransform: "uppercase" }}>Kementerian PUPR</div>
                  <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#6B7280", marginTop: 1 }}>BBWS Brantas · Divisi PPID</div>
                </div>
              </div>
            </div>

            {/* TECH STACK TAGS */}
            <div style={{ marginBottom: 32 }}>
              <div style={{ fontSize: 11, color: "#6B7280", fontFamily: "Inter, sans-serif", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>
                Stack Teknologi
              </div>
              {["Telegram Bot API", "Gemini 2.5 Flash", "n8n Workflow", "Google Drive API", "VPS Deployment"].map(t => (
                <TechTag key={t} label={t} />
              ))}
            </div>

            {/* SECTION 1 */}
            <section style={{ marginBottom: 40 }}>
              <h2 style={{
                fontFamily: "Playfair Display, Georgia, serif",
                fontSize: 26,
                color: NAVY,
                marginBottom: 16,
                borderBottom: `2px solid ${ACCENT}`,
                paddingBottom: 8,
              }}>Latar Belakang: Tantangan Layanan Pengaduan Manual</h2>

              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#374151", marginBottom: 16 }}>
                Divisi Pejabat Pengelola Informasi dan Dokumentasi (PPID) Balai Besar Wilayah Sungai Brantas (BBWS Brantas) 
                di bawah Kementerian Pekerjaan Umum dan Perumahan Rakyat (PUPR) selama ini mengandalkan proses manual 
                dalam menangani setiap permintaan informasi dan pengaduan dari masyarakat. Kondisi ini menciptakan 
                hambatan signifikan: keterlambatan respons saat volume permintaan tinggi, dan waktu staf yang tersita 
                untuk pertanyaan berulang yang sejatinya bisa diotomasi.
              </p>

              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#374151", marginBottom: 16 }}>
                BBWS Brantas sendiri merupakan Unit Pelaksana Teknis yang bertanggung jawab atas pengelolaan sumber daya 
                air di Daerah Aliran Sungai Brantas — mencakup perencanaan, pembangunan, hingga pemeliharaan infrastruktur 
                seperti bendungan, sungai, dan sistem irigasi. Dengan volume permintaan informasi publik yang terus 
                meningkat seiring tuntutan masyarakat akan transparansi, transformasi digital bukan lagi pilihan, 
                melainkan kebutuhan mendesak.
              </p>
            </section>

            {/* SECTION 2 */}
            <section style={{ marginBottom: 40 }}>
              <h2 style={{
                fontFamily: "Playfair Display, Georgia, serif",
                fontSize: 26,
                color: NAVY,
                marginBottom: 16,
                borderBottom: `2px solid ${ACCENT}`,
                paddingBottom: 8,
              }}>Solusi: Chatbot AI Berbasis Telegram dan Gemini</h2>

              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#374151", marginBottom: 16 }}>
                Melalui program Magang Mobilitas Akademik MBKM yang berlangsung selama lima bulan (Februari–Juli 2026), 
                Raihan merancang dan mengimplementasikan sistem chatbot AI yang berjalan penuh otomatis. Sistem ini 
                memanfaatkan tiga pilar teknologi utama: <strong>Telegram</strong> sebagai antarmuka komunikasi yang sudah 
                akrab bagi masyarakat, <strong>Google Gemini AI (model gemini-2.5-flash)</strong> sebagai mesin pemrosesan 
                bahasa alami (NLP), dan <strong>n8n</strong> sebagai platform orkestrasi workflow automation.
              </p>

              <WorkflowDiagram />

              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#374151", marginBottom: 16 }}>
                Arsitektur sistem terdiri dari lima node utama yang saling terhubung: <em>Telegram Trigger</em> sebagai 
                pintu masuk pesan, <em>Check Message</em> sebagai router yang membedakan perintah khusus dari percakapan biasa, 
                <em>AI Agent</em> yang mengolah pertanyaan menggunakan Gemini AI, <em>Simple Memory Node</em> 
                yang menyimpan hingga 5 konteks interaksi terakhir, serta <em>Send a Text Message</em> 
                yang mengirimkan balasan kembali ke pengguna.
              </p>

              <Quote
                text="Ketika pengguna mengetik /formulir_permohonan_data, sistem langsung mengirimkan file PDF formulir secara otomatis — tanpa intervensi operator satu pun."
                author="Raihan Syaputra Fikri, Pengembang Sistem"
              />
            </section>

            {/* TIMELINE */}
            <section style={{ marginBottom: 40 }}>
              <h2 style={{
                fontFamily: "Playfair Display, Georgia, serif",
                fontSize: 26,
                color: NAVY,
                marginBottom: 24,
                borderBottom: `2px solid ${ACCENT}`,
                paddingBottom: 8,
              }}>Perjalanan Lima Bulan Pengembangan</h2>

              <TimelineItem month="FEB" title="Orientasi & Analisis Kebutuhan" detail="Observasi alur pelayanan, wawancara staf PPID, penyusunan dokumen kebutuhan sistem" />
              <TimelineItem month="MAR" title="Pengembangan Telegram Bot & Integrasi Gemini AI" detail="Konfigurasi webhook, integrasi NLP, pengujian klasifikasi pesan, optimasi prompt engineering" />
              <TimelineItem month="APR" title="Implementasi Workflow n8n" detail="Instalasi n8n, integrasi database PostgreSQL, notifikasi admin, uji coba end-to-end" />
              <TimelineItem month="MEI" title="Deployment & Monitoring" detail="Deployment ke VPS instansi, uji coba terbatas, optimasi performa, penguatan keamanan" />
              <TimelineItem month="JUN" title="Finalisasi & Dokumentasi" detail="Analisis dampak, penyempurnaan akhir sistem, dokumentasi teknis lengkap" />
            </section>

            {/* FEATURES GRID */}
            <section style={{ marginBottom: 40 }}>
              <h2 style={{
                fontFamily: "Playfair Display, Georgia, serif",
                fontSize: 26,
                color: NAVY,
                marginBottom: 20,
                borderBottom: `2px solid ${ACCENT}`,
                paddingBottom: 8,
              }}>Tujuh Fitur yang Berhasil Diimplementasikan</h2>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 10 }}>
                <FeatureBadge icon="🕐" label="Respons Otomatis 24/7" />
                <FeatureBadge icon="🧠" label="Natural Language Understanding" />
                <FeatureBadge icon="💬" label="Context Memory (5 Interaksi)" />
                <FeatureBadge icon="📋" label="Informasi Instansi Lengkap" />
                <FeatureBadge icon="🔗" label="Integrasi Platform LAPOR" />
                <FeatureBadge icon="⚙️" label="Workflow Automation n8n" />
                <FeatureBadge icon="🤝" label="Persona Customer Service" />
              </div>

              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#374151", marginTop: 20 }}>
                Bot yang diberi nama <strong>"PPID BBWS Brantas Bot"</strong> ini memiliki persona sebagai customer service 
                dengan bahasa yang santun — menyapa pengguna dengan "kak" — dan mampu memberikan informasi alamat, 
                Google Maps, media sosial resmi, prosedur pengaduan, hingga mengarahkan ke platform LAPOR 
                (lapor.go.id) untuk pengaduan yang memerlukan penanganan formal.
              </p>
            </section>

            {/* SECTION 3 */}
            <section style={{ marginBottom: 40 }}>
              <h2 style={{
                fontFamily: "Playfair Display, Georgia, serif",
                fontSize: 26,
                color: NAVY,
                marginBottom: 16,
                borderBottom: `2px solid ${ACCENT}`,
                paddingBottom: 8,
              }}>Hambatan dan Solusi di Lapangan</h2>

              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#374151", marginBottom: 16 }}>
                Pengembangan sistem ini tidak tanpa rintangan. Pada tahap awal, ketiadaan server dedicated memaksa 
                penggunaan solusi tunnel sementara (ngrok) yang rentan terhadap ketidakstabilan koneksi. 
                Konfigurasi Google Gemini API dan Telegram Bot API juga memerlukan pemahaman mendalam tentang 
                OAuth, API keys, dan webhook configuration.
              </p>

              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#374151", marginBottom: 16 }}>
                Hambatan non-teknis pun tak kalah nyata: birokrasi perizinan instansi pemerintahan yang berlapis, 
                adaptasi budaya kerja formal, hingga proses negosiasi scope proyek agar selaras dengan ekspektasi 
                instansi dan kapasitas teknis yang tersedia dalam waktu terbatas. Namun seluruh hambatan ini berhasil 
                diatasi berkat dukungan penuh dari pembimbing lapang di Divisi PPID dan supervisi akademis dari 
                Dosen Pembimbing Lapangan UNESA.
              </p>
            </section>

            {/* SECTION 4 — DAMPAK */}
            <section style={{ marginBottom: 40 }}>
              <h2 style={{
                fontFamily: "Playfair Display, Georgia, serif",
                fontSize: 26,
                color: NAVY,
                marginBottom: 16,
                borderBottom: `2px solid ${ACCENT}`,
                paddingBottom: 8,
              }}>Dampak dan Potensi Keberlanjutan</h2>

              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#374151", marginBottom: 16 }}>
                Sistem ini sejalan dengan dua Sustainable Development Goals (SDGs): <em>SDG 9 (Industry, Innovation and 
                Infrastructure)</em> dan <em>SDG 16 (Peace, Justice and Strong Institutions)</em>. Dampaknya langsung 
                dirasakan oleh Divisi PPID yang kini memiliki sistem layanan yang responsif, terdokumentasi, dan 
                beroperasi penuh tanpa memerlukan keterlibatan operator manusia untuk pertanyaan-pertanyaan rutin.
              </p>

              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#374151" }}>
                Raihan juga merekomendasikan sejumlah pengembangan lanjutan: migrasi dari <em>Simple Memory</em> ke 
                memori persisten berbasis PostgreSQL atau Redis, perluasan knowledge base dengan FAQ dan prosedur 
                layanan lengkap, serta integrasi dengan sistem pencatatan internal PPID. Model chatbot ini bahkan 
                berpotensi direplikasi ke BBWS dan instansi PUPR lainnya di seluruh Indonesia sebagai solusi 
                digitalisasi layanan publik yang terbukti efektif.
              </p>
            </section>

          </article>

          {/* SIDEBAR */}
          <aside className="sidebar" style={{ width: 260, minWidth: 240, flexShrink: 0 }}>
            <div style={{ position: "sticky", top: 80 }}>

              {/* PROFIL MAHASISWA */}
              <div style={{
                background: "white",
                borderRadius: 12,
                padding: 20,
                marginBottom: 20,
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                border: "1px solid #F3F4F6",
              }}>
                <div style={{
                  fontSize: 11,
                  fontFamily: "Inter, sans-serif",
                  color: "#9CA3AF",
                  textTransform: "uppercase",
                  letterSpacing: 1.5,
                  marginBottom: 14,
                  fontWeight: 600,
                }}>Profil Mahasiswa</div>

                <div className="sidebar-avatar-wrap">
                  <div className="sidebar-avatar-glow" />
                  <div className="sidebar-avatar-ring" />
                  <img src="/profile.png" alt="Raihan Syaputra Fikri" className="sidebar-avatar-img" />
                </div>

                <InfoCard label="Nama" value="Raihan Syaputra Fikri" />
                <InfoCard label="NIM" value="23051204057" />
                <InfoCard label="Program Studi" value="S1 Teknik Informatika" sub="Universitas Negeri Surabaya" />
                <InfoCard label="Periode Magang" value="Feb – Jul 2026" sub="± 5 bulan" />
                <InfoCard label="Instansi" value="BBWS Brantas" sub="Kementerian PUPR, Surabaya" />
              </div>

              {/* STATISTIK PROYEK */}
              <div style={{
                background: NAVY,
                borderRadius: 12,
                padding: 20,
                marginBottom: 20,
                color: "white",
              }}>
                <div style={{
                  fontSize: 11,
                  fontFamily: "Inter, sans-serif",
                  color: ACCENT,
                  textTransform: "uppercase",
                  letterSpacing: 1.5,
                  marginBottom: 16,
                  fontWeight: 700,
                }}>Statistik Proyek</div>

                {[
                  { value: "5", unit: "Node", desc: "Workflow Utama" },
                  { value: "7", unit: "Fitur", desc: "Berhasil Diimplementasi" },
                  { value: "24/7", unit: "Jam", desc: "Beroperasi Otomatis" },
                  { value: "5", unit: "Konteks", desc: "Memori Percakapan" },
                  { value: "233", unit: "KB", desc: "PDF Formulir Otomatis" },
                ].map(({ value, unit, desc }) => (
                  <div key={desc} style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 12,
                    paddingBottom: 12,
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                  }}>
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "rgba(255,255,255,0.6)" }}>{desc}</span>
                    <div style={{ textAlign: "right" }}>
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: 16, fontWeight: 700, color: ACCENT }}>{value}</span>
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: 10, color: "rgba(255,255,255,0.4)", marginLeft: 2 }}>{unit}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* SDGs */}
              <div style={{
                background: "#F0FDF9",
                border: `1px solid ${ACCENT}44`,
                borderRadius: 12,
                padding: 20,
              }}>
                <div style={{
                  fontSize: 11,
                  fontFamily: "Inter, sans-serif",
                  color: "#065F46",
                  textTransform: "uppercase",
                  letterSpacing: 1.5,
                  marginBottom: 14,
                  fontWeight: 700,
                }}>Kontribusi SDGs</div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <div style={{
                    background: "#E05E26",
                    color: "white",
                    padding: "8px 12px",
                    borderRadius: 8,
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 700,
                    fontSize: 13,
                  }}>SDG 9<br /><span style={{ fontWeight: 400, fontSize: 10 }}>Inovasi &amp; Infrastruktur</span></div>
                  <div style={{
                    background: "#156A5E",
                    color: "white",
                    padding: "8px 12px",
                    borderRadius: 8,
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 700,
                    fontSize: 13,
                  }}>SDG 16<br /><span style={{ fontWeight: 400, fontSize: 10 }}>Institusi Kuat &amp; Adil</span></div>
                </div>
              </div>

            </div>
          </aside>
        </div>
      </main>

      {/* FOOTER */}
      <footer style={{
        background: "#0D1B2A",
        padding: "40px 24px",
        marginTop: 40,
        borderTop: `2px solid ${ACCENT}44`,
      }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}>
            <div>
              <div style={{
                fontFamily: "Playfair Display, serif",
                color: "white",
                fontSize: 18,
                fontWeight: 700,
                marginBottom: 4,
              }}>News of Internship</div>
              <div style={{ fontFamily: "Inter, sans-serif", color: "rgba(255,255,255,0.4)", fontSize: 12 }}>
                Laporan Akhir Magang Mobilitas Akademik MBKM 2026
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: "Inter, sans-serif", color: ACCENT, fontSize: 12, fontWeight: 600 }}>
                raihan.23057@mhs.unesa.ac.id
              </div>
              <div style={{ fontFamily: "Inter, sans-serif", color: "rgba(255,255,255,0.3)", fontSize: 11, marginTop: 2 }}>
                Universitas Negeri Surabaya · 2026
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
