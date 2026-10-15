import { useState } from "react";
import "./App.css";
import { FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import News from "./News";

const CV_URL =
  "https://docs.google.com/document/d/1zdfoc2-LBLkNjb11hweBIOdW-XOW-23p/edit?usp=sharing&ouid=114512959792367442978&rtpof=true&sd=true";
const SCHOLAR_URL = "https://scholar.google.com/citations?user=QyrnrU8AAAAJ&hl=en";
const LINKEDIN_URL = "https://www.linkedin.com/in/numan-zafar/";

const bannerVideos = ["/banner.mp4", "/banner2.mp4"];

const navSections = [
  { id: "publications", label: "Publications" },
  { id: "Acdemic-Services", label: "Acdemic Services" },
  { id: "awards", label: "Awards" },
  { id: "teaching", label: "Teaching" },
];

const publications = [
  {
    image: "/icmi.png",
    link: "https://doi.org/10.1145/3776574.3831134",
    title: "What you know, How you act: Transactional VR Authentication",
    authors: ["Numan Zafar", "Shafique Ahmad Chaudhry"],
    venue: [
      "28th ACM International Conference on Multimodal Interaction",
      "(ACM ICMI), Napoli, Italy, 2026",
    ],
  },
  {
    image: "/vrcai.png",
    link: "https://doi.org/10.1145/3779232.3779463",
    title: "Similarity-Aware Behavioral Biometrics for Detecting User Familiarity in VR",
    authors: ["Numan Zafar", "Shafique Ahmad Chaudhry"],
    venue: [
      "20th ACM SIGGRAPH International Conference on Virtual-Reality Continuum and its Applications in Industry",
      "(ACM SIGGRAPH VRCAI), Macau, China, 2025",
    ],
  },
  {
    image: "/ism.png",
    link: "https://doi.org/10.1109/ISM66958.2025.00061",
    title: "Knowledge-Based Behavioral Biometrics for Secure Authentication in Virtual Reality",
    authors: ["Numan Zafar", "Priyo Ranjan Kundu Prosun", "Shafique Ahmad Chaudhry"],
    venue: [
      "IEEE 27th International Symposium on Multimedia",
      "(IEEE ISM), Naples, Italy, 2025",
    ],
  },
  {
    image: "/isemv.png",
    link: "https://doi.org/10.48550/arXiv.2510.12994",
    title: "Deep Learning-Based Visual Fatigue Detection Using Eye Gaze Patterns in VR",
    authors: ["Numan Zafar", "Johnathan Locke", "Shafique Ahmad Chaudhry"],
    venue: [
      "2025 IEEE International Symposium on Emerging Metaverse",
      "(ISEMV), Honolulu, HI, USA, 2025",
    ],
  },
  {
    image: "/qomex.png",
    link: "https://doi.org/10.48550/arXiv.2510.12988",
    title: "Behavioral Biometrics for Automatic Detection of User Familiarity in VR",
    authors: ["Numan Zafar", "Priyo Ranjan Kundu Prosun", "Shafique Ahmad Chaudhry"],
    venue: [
      "17th International Conference on Quality of Multimedia Experience",
      "(QoMEX), Madrid, Spain, 2025",
    ],
  },
  {
    image: "/aixvr.png",
    link: "https://doi.org/10.48550/arXiv.2401.16443",
    title: "Evaluating deep networks for detecting user familiarity with VR from hand interactions",
    authors: ["Mingjun Li", "Numan Zafar", "Natasha Kholgade Banerjee", "Sean Banerjee"],
    venue: [
      "6th IEEE International Conference on Artificial Intelligence and eXtended and Virtual Reality",
      "(IEEE AIxVR), Los Angles, California, 2024",
    ],
  },
  {
    image: "/2023.png",
    link: "https://link.springer.com/chapter/10.1007/978-981-97-3682-9_72",
    title: "Novel Attention-Based Framework for Person Re-identification in Video Surveillance",
    authors: ["Lichao Cui", "Mingxin Liu", "Ruhua Wang", "Numan Zafar"],
    venue: [
      "International Conference on SmartRail, Traffic and Transportation Engineering",
      "(ICSTTE),Changsha, China, 2023",
    ],
  },
  {
    image: "/music.png",
    link: "https://link.springer.com/chapter/10.1007/978-981-16-7618-5_21",
    title: "Collaborative filtering based hybrid music recommendation system",
    authors: [
      "Muhammad Umair Hassan",
      "Numan Zafar",
      "Haider Ali",
      "Irfan Yaqoob",
      "Saleh Abdel Afou Alaliyat",
      "Ibrahim A Hameed",
    ],
    venue: [
      "Proceedings of International Conference on Information Technology and Applications",
      "(ICITA), Dubai, UAE, 2021",
    ],
  },
  {
    image: "/review.png",
    link: "https://doi.org/10.1109/ICAI52203.2021.9445247",
    title: "Towards deep learning: A review on adversarial attacks",
    authors: ["Muhammad Maaz Irfan", "Sheraz Ali", "Irfan Yaqoob", "Numan Zafar"],
    venue: [
      "IEEE International Conference on Artificial Intelligence",
      "(IEEE ICAI), Islamabad, Pakistan, 2021",
    ],
  },
  {
    image: "/pvgg.png",
    link: "https://doi.org/10.1016/j.neucom.2020.10.086",
    title: "PointVGG: Graph convolutional network with progressive aggregating features on point clouds",
    authors: [
      "Rongkang Li",
      "Yumeng Zhang",
      "Dongmei Niu",
      "Guangchao Yang",
      "Numan Zafar",
      "Caiming Zhang",
      "Xiuyang Zhao",
    ],
    venue: ["ELSEVIER, Neurocomputing, 2021", "Impact Factor 6.5"],
  },
];

const mentoredStudents = [
  {
    name: "Priyo Prosun",
    detail: "(Ph.D., Clarkson University)",
    date: "Jan 2025 – Current",
    description: "Virtual Reality, Unity, Machine Learning, server usage, and maintenance.",
  },
  {
    name: "Trey Rachall",
    detail: "(B.S., Texas State University), NSF REU Summer Researcher",
    date: "May 2025 – Aug 2025",
    description:
      "Virtual Reality, Unity, data collection and visualization, data analysis, Python programming, machine learning, server usage, and maintenance.",
  },
  {
    name: "Johnathan Locke",
    detail: "(B.S., Clarkson University), Jan 2025 – May 2025",
    description:
      "Virtual Reality, Python programming, data visualization, data analysis, machine learning, and paper writing.",
  },
  {
    name: "Deepthi Yanamala",
    detail: "(M.S., Clarkson University), Sep 2024 – Apr 2025",
    description: "Virtual Reality, Python programming, and machine learning.",
  },
  {
    name: "Jyothinadh Minnekanti",
    detail: "(M.S., Clarkson University), Sep 2022 – May 2024",
    description:
      "Virtual Reality, Unity, data collection and visualization, data analysis, machine learning, server usage and maintenance, and paper writing.",
  },
];

function scrollAfter(delay, scroll) {
  setTimeout(scroll, delay);
}

function App() {
  const [currentVideo, setCurrentVideo] = useState(0);
  const [page, setPage] = useState("home");

  const goToHomeSection = (sectionId) => {
    setPage("home");

    scrollAfter(300, () => {
      const section = document.getElementById(sectionId);

      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  };

  const goToNews = () => {
    setPage("news");
    scrollAfter(100, () => window.scrollTo({ top: 0, behavior: "smooth" }));
  };

  const navClick = (handler) => (e) => {
    e.preventDefault();
    handler();
  };

  return (
    <div className="app-layout">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="topbar-left">
            <a href="#home" className="brand" onClick={navClick(() => goToHomeSection("home"))}>
              Numan
            </a>

            <nav className="nav">
              {navSections.map(({ id, label }) => (
                <a key={id} href={`#${id}`} onClick={navClick(() => goToHomeSection(id))}>
                  {label}
                </a>
              ))}
              <a href="#news" onClick={navClick(goToNews)}>
                News
              </a>
              <a href={CV_URL} target="_blank" rel="noreferrer">
                CV
              </a>
            </nav>
          </div>

          <div className="topbar-right">
            <a href={SCHOLAR_URL} target="_blank" rel="noreferrer" className="icon-link">
              <img src="/google.svg" alt="Google Scholar" className="header-icon" />
            </a>

            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="icon-link">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </header>

      {page === "home" ? (
        <main className="container">
          <section className="hero">
            <div className="hero-image">
              <img src="/dp.jpeg" alt="Numan" />

              <div className="image-contact">
                <p className="email-row">
                  <MdEmail className="email-icon" />
                  <span>zafarn@clarkson.edu</span>
                </p>

                <p className="email-row">
                  <MdEmail className="email-icon" />
                  <span>numanzafar7@gmail.com</span>
                </p>

                <div className="opportunity-box">
                  <p className="opportunity-title">
                    Open to Postdoc & Research Scientist Opportunities
                  </p>
                  <p className="opportunity-text">
                    I am actively seeking postdoctoral, research scientist, and industry research
                    roles in HCI, Spatial Computing, AR/VR/XR, AI, Human-Centered Computing, and
                    Computer Vision.
                  </p>
                </div>
              </div>
            </div>

            <div className="hero-text">
              <h1>Numan Zafar</h1>

              <p>PhD Candidate (ABD)</p>

              <p>
                Numan is a final-year PhD candidate in the Department of Computer Science at
                Clarkson University. His research focuses on the intersection of human–computer
                interaction, spatial computing, AI, and multimodal learning, and modeling user
                behavior and cognitive patterns in immersive environments to improve interaction
                design, user experience, usability, and trust.
              </p>

              <p>
                Research interests include Human-Computer Interaction, Spatial Computing,
                Interactive Systems, User Experience, Multimodal Learning, AI for HCI, AR/VR/XR,
                and Computer Vision & Graphics.
              </p>

              <section className="banner-section">
                <div className="banner-wrap">
                  <video
                    key={bannerVideos[currentVideo]}
                    className="banner-video"
                    autoPlay
                    muted
                    playsInline
                    loop={currentVideo === 0}
                    onEnded={() => setCurrentVideo(0)}
                  >
                    <source src={bannerVideos[currentVideo]} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>

                  <div className="banner-controls">
                    {currentVideo > 0 ? (
                      <button
                        className="banner-arrow"
                        onClick={() => setCurrentVideo(currentVideo - 1)}
                        aria-label="Previous video"
                      >
                        &lt;
                      </button>
                    ) : (
                      <div className="banner-arrow-space" />
                    )}

                    <div className="banner-dots">
                      {bannerVideos.map((_, index) => (
                        <button
                          key={index}
                          className={`banner-dot ${currentVideo === index ? "active" : ""}`}
                          onClick={() => setCurrentVideo(index)}
                          aria-label={`Go to video ${index + 1}`}
                        />
                      ))}
                    </div>

                    {currentVideo < bannerVideos.length - 1 ? (
                      <button
                        className="banner-arrow"
                        onClick={() => setCurrentVideo(currentVideo + 1)}
                        aria-label="Next video"
                      >
                        &gt;
                      </button>
                    ) : (
                      <div className="banner-arrow-space" />
                    )}
                  </div>
                </div>
              </section>
            </div>
          </section>

          <section id="publications" className="section">
            <h2>Publications</h2>

            {publications.map((pub, index) => (
              <div className="publication-item" key={pub.link}>
                <div className="publication-image">
                  <img src={pub.image} alt={`Publication ${index + 1}`} />
                  <p className="publication-links">
                    <a href={pub.link} target="_blank" rel="noreferrer" className="doi-button">
                      Paper
                    </a>
                  </p>
                </div>
                <div className="publication-content">
                  <h3>{pub.title}</h3>
                  <p className="publication-authors">
                    {pub.authors.map((author, i) => (
                      <span key={author}>
                        {i > 0 && ", "}
                        {author === "Numan Zafar" ? <strong>{author}</strong> : author}
                      </span>
                    ))}
                  </p>
                  <p className="publication-venue">
                    <em>
                      {pub.venue[0]}
                      <br />
                      {pub.venue[1]}
                    </em>
                  </p>
                </div>
              </div>
            ))}
          </section>

          <section id="Acdemic-Services" className="section">
            <h2>Acdemic Services</h2>
            <p>
              <strong>Reivewer</strong>
              <br />
              IEEE TVCG
              <br />
              IEEE TOG
              <br />
              IEEE VIS 2026
              <br />
              QoMEX 2026
              <br />
              FLICS 2026
            </p>
          </section>

          <section id="awards" className="section">
            <h2>Awards</h2>
            <p>
              <strong>Travel Grant</strong> : Awarded by QoMEX - 2025
              <br />
              <strong>Travel Grant</strong> : Awarded by Clarkson University Graduate Student
              Association (CUGSA) - 2025
              <br />
              <strong>Phalanx Award</strong> : Prestigious award of the Clarkson University - 2025
            </p>
          </section>

          <section id="teaching" className="section">
            <h2>Teaching</h2>

            <p>
              <strong>Students Mentored</strong>
            </p>

            <ul className="mentored-students">
              {mentoredStudents.map(({ name, detail, date, description }) => (
                <li key={name}>
                  <strong>{name}</strong> {detail}
                  <br />
                  {date && (
                    <>
                      <span className="student-date">{date}</span>
                      <br />
                    </>
                  )}
                  <span className="student-description">{description}</span>
                </li>
              ))}
            </ul>
          </section>
        </main>
      ) : (
        <News />
      )}

      <footer className="bottombar">
        <p>Updated in October 2026 by Numan</p>
      </footer>
    </div>
  );
}

export default App;
