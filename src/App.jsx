import { useState, useMemo } from 'react';
import {
  Home,
  ShieldCheck,
  LayoutGrid,
  Layers,
  Paintbrush,
  Wrench,
  Hammer,
  Route,
  Zap,
  MessageCircle,
  ArrowRight,
  Check,
  ChevronDown,
  MoveHorizontal,
  Calculator,
  MapPin,
  Mail,
  User,
  Phone,
  Target,
  Eye,
} from 'lucide-react';
import {
  SITE,
  STATS,
  SERVICES,
  VISION,
  MISSIONS,
  ESTIMATOR_JOBS,
  PROCESS_STEPS,
  FAQS,
  waLink,
} from './data/site';

function ServiceIcon({ name }) {
  switch (name) {
    case 'home':
      return <Home size={20} strokeWidth={2.2} />;
    case 'shield':
      return <ShieldCheck size={20} strokeWidth={2.2} />;
    case 'grid':
      return <LayoutGrid size={20} strokeWidth={2.2} />;
    case 'layers':
      return <Layers size={20} strokeWidth={2.2} />;
    case 'paint':
      return <Paintbrush size={20} strokeWidth={2.2} />;
    case 'hammer':
      return <Hammer size={20} strokeWidth={2.2} />;
    case 'road':
      return <Route size={20} strokeWidth={2.2} />;
    case 'zap':
      return <Zap size={20} strokeWidth={2.2} />;
    default:
      return <Wrench size={20} strokeWidth={2.2} />;
  }
}

function formatRp(val) {
  return `Rp ${Math.round(val).toLocaleString('id-ID')}`;
}

export default function App() {
  const [sliderPos, setSliderPos] = useState(50);

  const [jobId, setJobId] = useState(ESTIMATOR_JOBS[0].id);
  const [workMode, setWorkMode] = useState('lengkap');
  const [area, setArea] = useState(ESTIMATOR_JOBS[0].defaultArea);

  const [openFaq, setOpenFaq] = useState(0);

  const selectedJob = useMemo(
    () => ESTIMATOR_JOBS.find((j) => j.id === jobId) || ESTIMATOR_JOBS[0],
    [jobId]
  );

  const handleChangeJob = (nextId) => {
    setJobId(nextId);
    const nextJob = ESTIMATOR_JOBS.find((j) => j.id === nextId);
    if (nextJob) setArea(nextJob.defaultArea);
  };

  const estimate = useMemo(() => {
    if (workMode === 'harian') {
      const estDays = Math.max(
        1,
        Math.ceil(area / (selectedJob.id === 'cat' ? 35 : selectedJob.id === 'baja-ringan' ? 15 : 10))
      );
      return {
        min: selectedJob.rates.harian.min * estDays,
        max: selectedJob.rates.harian.max * estDays,
        subtitle: `Perkiraan durasi ±${estDays} hari kerja (${selectedJob.rates.harian.note}). Belum termasuk material.`,
        modeLabel: 'Sistem Harian',
      };
    }
    const rate = selectedJob.rates[workMode];
    return {
      min: rate.min * area,
      max: rate.max * area,
      subtitle:
        workMode === 'tenaga'
          ? 'Hanya jasa tenaga tukang (material disediakan pemilik). Angka final disepakati setelah survey.'
          : 'Estimasi awal tenaga + material terbaik. Spesifikasi merek & harga final dituangkan dalam RAB tertulis.',
      modeLabel: workMode === 'tenaga' ? 'Borongan Tenaga' : 'Borongan + Material',
    };
  }, [selectedJob, workMode, area]);

  const estimatorWaMessage = `Halo Pak ${SITE.owner} (${SITE.brandFull}), saya mau konsultasi estimasi:\n- Pekerjaan: ${selectedJob.label}\n- Sistem: ${estimate.modeLabel}\n- Perkiraan luas: ${area} ${selectedJob.unit}\n- Estimasi awal web: ${formatRp(estimate.min)} – ${formatRp(estimate.max)}\n\nBoleh minta rincian & jadwal survey?`;

  return (
    <div>
      {/* ==================== HEADER ==================== */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand">
            <span className="brand-mark" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 11L12 3L21 11V20H3V11Z"
                  stroke="#F5F4F0"
                  strokeWidth="2.4"
                  strokeLinejoin="miter"
                />
                <rect x="9.5" y="12.5" width="5" height="7.5" fill="#D95D24" />
              </svg>
            </span>
            <span>
              <div className="brand-name">{SITE.brand}</div>
              <div className="brand-sub">{SITE.tagline}</div>
            </span>
          </a>

          <nav className="nav-links" aria-label="Navigasi utama">
            <a href="#layanan">Layanan</a>
            <a href="#visi-misi">Visi &amp; Misi</a>
            <a href="#portofolio">Before–After</a>
            <a href="#estimasi">Estimasi</a>
            <a href="#alur">Alur Kerja</a>
          </nav>

          <a
            href={waLink(`Halo Pak ${SITE.owner} (${SITE.brandFull}), saya mau tanya jasa tukang / renovasi.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent btn-sm"
          >
            <MessageCircle size={15} strokeWidth={2.4} />
            <span>Chat WA</span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* ==================== HERO ==================== */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="hero-badges">
                <span className="spec-badge is-accent">
                  <Check size={13} strokeWidth={3} /> Melayani Se-Indonesia
                </span>
                <span className="spec-badge">Cepat · Rapi · Amanah</span>
              </div>

              <h1 className="hero-title">
                {SITE.brandFull}: <span>Cepat, Rapi,</span> &amp; Amanah.
              </h1>

              <p className="hero-desc">
                Melayani <strong>bangun baru, renovasi, perbaikan, pengaspalan, keramik, cat, plafon,
                baja ringan, hingga instalasi listrik &amp; air</strong> bersama tim tukang
                berpengalaman dan material terbaik.
              </p>

              <div className="hero-cta-row">
                <a
                  href={waLink(`Halo Pak ${SITE.owner} (${SITE.brandFull}), saya ingin konsultasi proyek bangunan.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent"
                >
                  <MessageCircle size={17} strokeWidth={2.4} />
                  WA: {SITE.whatsappDisplay}
                </a>
                <a href="#estimasi" className="btn btn-outline">
                  <Calculator size={16} strokeWidth={2.3} />
                  Hitung Estimasi Biaya
                </a>
              </div>
            </div>

            <div className="hero-photo-frame">
              <img
                src="/images/hero.jpg"
                alt="Tukang profesional Jasa Tukang Bangunan Express memeriksa presisi dinding dengan waterpass"
                className="hero-photo"
              />
              <div className="hero-photo-meta">
                <span>Owner: {SITE.owner}</span>
                <span>Purwokerto · Se-Indonesia</span>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== STATS BAR ==================== */}
        <section className="stats-bar" aria-label="Keunggulan utama">
          <div className="container stats-grid">
            {STATS.map((s) => (
              <div className="stat-cell" key={s.label}>
                <div className="stat-value tabular">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== SERVICES (9 REAL SERVICES) ==================== */}
        <section id="layanan" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">Company Profile</div>
                <h2 className="section-title">9 Layanan Utama Kami</h2>
              </div>
              <p className="section-sub">
                Dari perbaikan skala kecil hingga pembangunan baru dan pengaspalan—ditangani dengan
                jujur, transparan, dan bertanggung jawab.
              </p>
            </div>

            <div className="services-grid">
              {SERVICES.map((svc) => (
                <article className="service-card" key={svc.id}>
                  <div>
                    <div className="service-top">
                      <span className="service-icon">
                        <ServiceIcon name={svc.icon} />
                      </span>
                      <span className="service-code">/{svc.code}</span>
                    </div>
                    <h3 className="service-title">{svc.name}</h3>
                    <p className="service-desc">{svc.desc}</p>
                  </div>

                  <div className="service-foot">
                    <div>
                      <span className="service-price">{svc.price}</span>
                      <span className="service-unit">{svc.unit}</span>
                    </div>
                    <a
                      href={waLink(
                        `Halo Pak ${SITE.owner} (${SITE.brandFull}), saya tertarik dengan layanan *${svc.name}*. Boleh konsultasi lebih lanjut?`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="service-wa-link"
                    >
                      Tanya <ArrowRight size={14} strokeWidth={2.6} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== VISI, MISI & OWNER PROFILE ==================== */}
        <section id="visi-misi" className="section section-border">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">Tentang Kami</div>
                <h2 className="section-title">Visi, Misi &amp; Kontak Resmi</h2>
              </div>
              <p className="section-sub">
                Komitmen kami dalam setiap proyek bangunan: kualitas kerja, kejujuran anggaran, dan
                kepuasan jangka panjang pelanggan.
              </p>
            </div>

            <div className="vm-grid">
              <div className="vision-card">
                <div>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 7,
                      fontFamily: 'var(--font-display)',
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: '#F59E72',
                    }}
                  >
                    <Eye size={15} strokeWidth={2.4} /> Visi Kami
                  </div>
                  <p className="vision-quote">“{VISION}”</p>
                </div>

                <div className="owner-box">
                  <div className="owner-row">
                    <User size={16} color="#F59E72" style={{ marginTop: 2, flexShrink: 0 }} />
                    <div>
                      <span style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#9AA5AE' }}>
                        Owner
                      </span>
                      <strong>{SITE.owner}</strong>
                    </div>
                  </div>
                  <div className="owner-row">
                    <Phone size={16} color="#F59E72" style={{ marginTop: 2, flexShrink: 0 }} />
                    <a
                      href={waLink(`Halo Pak ${SITE.owner}, saya melihat profil ${SITE.brandFull}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {SITE.whatsappDisplay} (HP / WhatsApp)
                    </a>
                  </div>
                  <div className="owner-row">
                    <Mail size={16} color="#F59E72" style={{ marginTop: 2, flexShrink: 0 }} />
                    <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                  </div>
                  <div className="owner-row">
                    <MapPin size={16} color="#F59E72" style={{ marginTop: 2, flexShrink: 0 }} />
                    <span>{SITE.address}</span>
                  </div>
                </div>
              </div>

              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 7,
                    fontFamily: 'var(--font-display)',
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--accent)',
                    marginBottom: 12,
                  }}
                >
                  <Target size={15} strokeWidth={2.4} /> Misi Kami
                </div>
                <div className="mission-list">
                  {MISSIONS.map((m) => (
                    <div className="mission-item" key={m.no}>
                      <span className="mission-no tabular">{m.no}</span>
                      <p className="mission-text">{m.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== BEFORE / AFTER SLIDER ==================== */}
        <section id="portofolio" className="section section-border">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">Ilustrasi Transformasi</div>
                <h2 className="section-title">Geser Sebelum &amp; Sesudah</h2>
              </div>
              <p className="section-sub">
                Geser pegangan oranye ke kiri atau kanan untuk melihat gambaran hasil renovasi
                ruang tamu yang rapi, terang, dan modern.
              </p>
            </div>

            <div className="ba-layout">
              <div className="ba-frame">
                <img src="/images/after.jpg" alt="Hasil ruang tamu sesudah renovasi" className="ba-img" />
                <div
                  className="ba-before-wrap"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <img
                    src="/images/before.jpg"
                    alt="Kondisi ruang tamu sebelum renovasi"
                    className="ba-img"
                  />
                </div>

                <span className="ba-label left">Sebelum</span>
                <span className="ba-label right">Sesudah</span>

                <div className="ba-divider" style={{ left: `${sliderPos}%` }}>
                  <div className="ba-handle">
                    <MoveHorizontal size={18} strokeWidth={2.6} />
                  </div>
                </div>

                <input
                  type="range"
                  min={0}
                  max={100}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label="Geser perbandingan sebelum dan sesudah renovasi"
                  className="ba-range"
                />
              </div>

              <div className="ba-specs">
                <div className="eyebrow" style={{ marginBottom: 8 }}>Contoh Pekerjaan</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, margin: '0 0 12px' }}>
                  Renovasi Ruang Tamu &amp; Lantai Granit
                </h3>

                <div className="ba-spec-row">
                  <span>Cakupan</span>
                  <strong>Keramik, Plafon, Cat</strong>
                </div>
                <div className="ba-spec-row">
                  <span>Sistem</span>
                  <strong>Harian / Borongan</strong>
                </div>
                <div className="ba-spec-row">
                  <span>Area Layanan</span>
                  <strong>Se-Indonesia</strong>
                </div>
                <div className="ba-spec-row">
                  <span>Kantor Pusat</span>
                  <strong>Purwokerto, Banyumas</strong>
                </div>

                <a
                  href={waLink(
                    `Halo Pak ${SITE.owner}, saya ingin konsultasi renovasi ruang tamu / rumah bersama ${SITE.brandFull}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-dark"
                  style={{ width: '100%', marginTop: 18 }}
                >
                  <MessageCircle size={16} strokeWidth={2.3} />
                  Tanya Biaya Seperti Ini
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== COST ESTIMATOR ==================== */}
        <section id="estimasi" className="section section-border">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">Transparansi Harga</div>
                <h2 className="section-title">Kalkulator Estimasi Cepat</h2>
              </div>
              <p className="section-sub">
                Cek gambaran awal biaya bangun baru, renovasi, baja ringan, hingga pengaspalan.
                Angka final disepakati setelah survey lokasi.
              </p>
            </div>

            <div className="est-panel">
              <div className="est-form">
                <div>
                  <label htmlFor="job-select" className="est-label">
                    1. Pilih Jenis Pekerjaan
                  </label>
                  <select
                    id="job-select"
                    className="est-select"
                    value={jobId}
                    onChange={(e) => handleChangeJob(e.target.value)}
                  >
                    {ESTIMATOR_JOBS.map((j) => (
                      <option key={j.id} value={j.id}>
                        {j.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="est-label">2. Pilih Sistem Pengerjaan</span>
                  <div className="est-mode-row">
                    {[
                      { id: 'harian', label: 'Harian' },
                      { id: 'tenaga', label: 'Borongan Tenaga' },
                      { id: 'lengkap', label: 'Borongan + Material' },
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        className={`est-mode-btn ${workMode === m.id ? 'active' : ''}`}
                        onClick={() => setWorkMode(m.id)}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="area-range" className="est-label">
                    3. Perkiraan Luas Area ({selectedJob.unit})
                  </label>
                  <div className="est-slider-row">
                    <input
                      id="area-range"
                      type="range"
                      className="est-range"
                      min={selectedJob.minArea}
                      max={selectedJob.maxArea}
                      value={area}
                      onChange={(e) => setArea(Number(e.target.value))}
                    />
                    <span className="est-area-badge tabular">
                      {area} {selectedJob.unit}
                    </span>
                  </div>
                </div>
              </div>

              <div className="est-result">
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: '#F59E72',
                    }}
                  >
                    Estimasi Kasar ({estimate.modeLabel})
                  </span>
                  <div className="est-price tabular">
                    {formatRp(estimate.min)}
                    <br />
                    <span style={{ color: '#9AA5AE', fontSize: '0.62em' }}>s/d </span>
                    {formatRp(estimate.max)}
                  </div>
                  <p className="est-note">{estimate.subtitle}</p>
                </div>

                <a
                  href={waLink(estimatorWaMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent"
                  style={{ width: '100%' }}
                >
                  <MessageCircle size={17} strokeWidth={2.4} />
                  Kirim ke WA {SITE.owner}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== PROCESS ==================== */}
        <section id="alur" className="section section-border">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">Cara Pemesanan</div>
                <h2 className="section-title">Alur Kerja 4 Langkah Jelas</h2>
              </div>
            </div>

            <div className="process-grid">
              {PROCESS_STEPS.map((st) => (
                <div className="process-card" key={st.no}>
                  <div className="process-no tabular">{st.no}</div>
                  <h3>{st.title}</h3>
                  <p>{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== FAQ ==================== */}
        <section className="section section-border">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">Tanya Jawab</div>
                <h2 className="section-title">Pertanyaan Umum</h2>
              </div>
            </div>

            <div className="faq-list">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div className="faq-item" key={item.q}>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={18}
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.18s ease',
                          flexShrink: 0,
                        }}
                      />
                    </button>
                    {isOpen && <div className="faq-body">{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==================== CTA BAND ==================== */}
        <section className="cta-band">
          <div className="container cta-inner">
            <div>
              <h2>Siap Mulai Proyek Bersama Kami?</h2>
              <p>
                Melayani area <strong>SE-INDONESIA</strong>. Hubungi Owner{' '}
                <strong>{SITE.owner}</strong> sekarang untuk konsultasi cepat &amp; transparan.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a
                href={waLink(`Halo Pak ${SITE.owner}, saya mau konsultasi proyek dengan ${SITE.brandFull}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent"
              >
                <MessageCircle size={18} strokeWidth={2.4} />
                {SITE.whatsappDisplay}
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="btn btn-outline"
              >
                <Mail size={16} strokeWidth={2.3} />
                Email Kami
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ==================== FOOTER ==================== */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <strong style={{ color: '#fff', fontFamily: 'var(--font-display)' }}>
              {SITE.brandFull}
            </strong>{' '}
            · {SITE.tagline} · Owner: {SITE.owner}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <MapPin size={13} /> {SITE.address}
            </span>
            <a
              href={`mailto:${SITE.email}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
            >
              <Mail size={13} /> {SITE.email}
            </a>
          </div>
        </div>
      </footer>

      {/* ==================== FLOATING WHATSAPP FAB ==================== */}
      <a
        href={waLink(`Halo Pak ${SITE.owner} (${SITE.brandFull}), saya mau konsultasi jasa tukang bangunan.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-fab"
        aria-label="Chat WhatsApp Jasa Tukang Bangunan Express"
      >
        <MessageCircle size={18} strokeWidth={2.5} />
        <span>Chat WhatsApp</span>
      </a>
    </div>
  );
}
