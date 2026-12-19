
import React, { useState } from "react";

const levels = ["L1", "L2", "L3", "M1", "M2"];

const specialties = {
  L1: ["Tronc Commun SNV"],
  L2: ["Sciences Biologiques"],
  L3: ["Biochimie", "Microbiologie", "Génétique", "Biologie Cellulaire"],
  M1: ["Biochimie", "Microbiologie", "Génétique", "Immunologie"],
  M2: ["Biochimie", "Microbiologie", "Génétique", "Immunologie"]
};

export default function App() {
  const [level, setLevel] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [semester, setSemester] = useState("");
  const [subject, setSubject] = useState("");

  const semesters = level === "L1"
    ? ["S1", "S2"]
    : level === "L2"
    ? ["S3", "S4"]
    : level === "L3"
    ? ["S5", "S6"]
    : level === "M1"
    ? ["S1", "S2"]
    : ["S3", "S4"];

  const subjects = [
    "Biochimie",
    "Génétique",
    "Biophysique",
    "Zoologie",
    "Biologie Cellulaire",
    "Microbiologie",
    "Écologie et Environnement",
    "TCE"
  ];

  return (
    <main className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">🧬</span>
          <div>
            <strong>BIO BAHADDI</strong>
            <small>ACADEMIC</small>
          </div>
        </div>
        <span className="language">AR | FR | EN</span>
      </header>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">THE WORLD OF BIOLOGICAL SCIENCES</span>
          <h1>
            اكتشف عالماً جديداً
            <br />
            من المعرفة العلمية
          </h1>
          <p>
            منصتك الأكاديمية الذكية للتعلم والفهم والبحث
            والتفوق في علوم الطبيعة والحياة.
          </p>
          <div className="hero-tag">🌿 LEARN · EXPLORE · EXCEL</div>
        </div>
        <div className="dna">🧬</div>
      </section>

      <section className="selection">
        <div className="section-heading">
          <span>01 / YOUR ACADEMIC JOURNEY</span>
          <h2>ابدأ رحلتك الأكاديمية</h2>
          <p>اختر مستواك الدراسي للمتابعة</p>
        </div>

        <div className="level-grid">
          {levels.map((item) => (
            <button
              key={item}
              className={`level-card ${level === item ? "active" : ""}`}
              onClick={() => {
                setLevel(item);
                setSpecialty("");
                setSemester("");
                setSubject("");
              }}
            >
              <span>{item}</span>
              <small>{item.startsWith("L") ? "Licence" : "Master"}</small>
            </button>
          ))}
        </div>

        {level && (
          <div className="next-step">
            <h3>اختر التخصص</h3>
            <div className="choice-grid">
              {specialties[level].map((item) => (
                <button
                  key={item}
                  className={`choice ${specialty === item ? "active" : ""}`}
                  onClick={() => {
                    setSpecialty(item);
                    setSemester("");
                    setSubject("");
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}

        {specialty && (
          <div className="next-step">
            <h3>اختر السداسي</h3>
            <div className="choice-grid">
              {semesters.map((item) => (
                <button
                  key={item}
                  className={`choice ${semester === item ? "active" : ""}`}
                  onClick={() => {
                    setSemester(item);
                    setSubject("");
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}

        {semester && (
          <div className="next-step">
            <h3>اختر المقياس</h3>
            <div className="choice-grid">
              {subjects.map((item) => (
                <button
                  key={item}
                  className={`choice ${subject === item ? "active" : ""}`}
                  onClick={() => setSubject(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}

        {subject && (
          <div className="selected-subject">
            <span>تم اختيار المقياس بنجاح</span>
            <h2>{subject}</h2>
            <p>{level} · {specialty} · {semester}</p>
            <button className="start-button" onClick={() => alert("سنضيف صفحة خدمات المقياس في المرحلة القادمة.")}>
              دخول إلى مساحة المقياس ←
            </button>
          </div>
        )}
      </section>

      <footer>
        <strong>BIO BAHADDI ACADEMIC 🧬</strong>
        <p>Empowering the next generation of biological scientists.</p>
      </footer>
    </main>
  );
}
