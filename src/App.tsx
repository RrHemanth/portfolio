import { useEffect } from "react";
import "./App.css";

const GITHUB = "https://github.com/RrHemanth";
const LINKEDIN = "https://www.linkedin.com/in/hemanthreddyreddy/";

const devicon = (path: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`;

const simple = (name: string) =>
  `https://cdn.simpleicons.org/${name}`;

function Icon({
  children,
  size = 20,
}: {
  children: React.ReactNode;
  size?: number;
}) {
  return (
    <span
      className="inline-icon"
      style={{ width: size, height: size }}
    >
      {children}
    </span>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M12 .7A11.3 11.3 0 0 0 8.4 22.8c.6.1.8-.2.8-.6v-2.1c-3.4.7-4.1-1.4-4.1-1.4-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.4 3.6 1.1.1-.8.4-1.4.8-1.7-2.7-.3-5.6-1.4-5.6-6a4.7 4.7 0 0 1 1.3-3.3 4.4 4.4 0 0 1 .1-3.3s1-.3 3.4 1.3a11.8 11.8 0 0 1 6.2 0c2.4-1.6 3.4-1.3 3.4-1.3a4.4 4.4 0 0 1 .1 3.3 4.7 4.7 0 0 1 1.3 3.3c0 4.7-2.9 5.7-5.6 6 .4.4.8 1.1.8 2.2v3.2c0 .4.2.7.8.6A11.3 11.3 0 0 0 12 .7Z"
      />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M5.3 7.8H1.8V22h3.5V7.8ZM3.5 2A2.1 2.1 0 1 0 3.5 6.2 2.1 2.1 0 0 0 3.5 2ZM22.2 13.8c0-4.3-2.3-6.3-5.3-6.3-2.5 0-3.6 1.4-4.2 2.3v-2H9.2V22h3.5v-7c0-1.8.4-3.6 2.7-3.6 2.3 0 2.3 2.1 2.3 3.7V22h3.5l1-8.2Z"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <path
        d="M3 5.5h18v13H3zM3.8 6.4 12 13l8.2-6.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  );
}

function Arrow() {
  return <span className="arrow">→</span>;
}

/* -------------------------------------------------------------------------- */
/* HERO DATA WAVE                                                              */
/* -------------------------------------------------------------------------- */

function DataWave() {
  return (
    <div className="data-scene" aria-hidden="true">
      <svg viewBox="0 0 900 520">
        <defs>
          <linearGradient id="wave" x1="0" x2="1">
            <stop stopColor="#24b8ff" stopOpacity=".08" />
            <stop offset=".5" stopColor="#31e8c0" stopOpacity=".8" />
            <stop offset="1" stopColor="#31e8c0" stopOpacity=".05" />
          </linearGradient>
        </defs>

        {Array.from({ length: 15 }).map((_, i) => (
          <path
            key={i}
            d={`M 0 ${260 + i * 7}
               C 170 ${100 + i * 9},
                 290 ${410 - i * 5},
                 470 ${230 + i * 3}
               S 720 ${80 + i * 10},
                 900 ${230 + i * 5}`}
            fill="none"
            stroke="url(#wave)"
            strokeWidth="1"
            opacity={0.22 + i * 0.025}
          />
        ))}

        {Array.from({ length: 85 }).map((_, i) => {
          const x = (i * 97) % 880;
          const y =
            260 +
            Math.sin(i * 0.62) * 75 +
            ((i * 37) % 90) -
            45;

          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i % 8 === 0 ? 2.8 : 1.3}
              fill={i % 4 === 0 ? "#55f1cd" : "#38baf7"}
              opacity={i % 8 === 0 ? ".95" : ".45"}
            />
          );
        })}
      </svg>

      <div className="signal s1">
        <i /> DATA
      </div>

      <div className="signal s2">
        <i /> MODELS
      </div>

      <div className="signal s3">
        <i /> SYSTEMS
      </div>
      
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* PROJECT VISUALS                                                             */
/* -------------------------------------------------------------------------- */

function RagVisual() {
  return (
    <div className="rag-visual">
      <div className="rag-main">
        {["Query", "Rewrite", "Retrieve", "Rerank", "LLM"].map(
          (item, index) => (
            <div className="rag-piece" key={item}>
              <div>{item}</div>
              {index < 4 && <span>→</span>}
            </div>
          )
        )}
      </div>

      <div className="rag-loop">
        <span>Evaluate</span>
        <b>→</b>
        <span>Experience Memory</span>
        <b>→</b>
        <span>Improve Retrieval</span>
        <b>↗</b>
      </div>
    </div>
  );
}

function RecsysVisual() {
  return (
    <div className="rag-visual">
      <div className="rag-main">
        {["User History", "ALS + Popular", "LightGBM Rerank", "Top 10"].map(
          (item, index) => (
            <div className="rag-piece" key={item}>
              <div>{item}</div>
              {index < 3 && <span>→</span>}
            </div>
          )
        )}
      </div>

      <div className="rag-loop">
        <span>Serve</span>
        <b>→</b>
        <span>Drift Monitor</span>
        <b>→</b>
        <span>Retrain</span>
        <b>↗</b>
      </div>
    </div>
  );
}

const experiences = [
  {
    date: "Jul 2024 — Aug 2026",
    place: "Bengaluru, India",
    role: "AI Software Development Engineer",
    company: "TELUS Digital",
    logo: "/assets/telus-logo.png",
    logoClass: "telus",
    bullets: [
      "Built a synthetic data generation pipeline using CycleGAN and Stable Diffusion XL (SDXL) for domain adaptation of driving-perception models, using mixed precision and ONNX Runtime to reduce inference memory by 40% and latency by 30%.",
      "Reduced infrastructure costs by approximately $60,000 per year by migrating a legacy computer vision pipeline from always-on AWS EC2 to a scheduled AWS Lambda architecture, eliminating idle compute.",
      "Within the migrated pipeline, built fault-tolerant job processing to accelerate CPU-heavy ML workloads using Python multiprocessing and thread pools, with execution locking, per-job failure isolation and Amazon CloudWatch logging.",
      "Reduced export turnaround time by 84% by building an event-driven AWS Lambda pipeline that automated client JSON/XML dataset exports, giving clients self-service delivery and removing manual script runs.",
      "Cut manual annotation effort by 80–90% on multi-frame LiDAR sequences by labeling one merged keyframe per sequence and propagating semantic segmentation labels to all frames with KD-tree nearest-neighbor search.",
    ],
    tags: [
      "Python",
      "Stable Diffusion XL",
      "CycleGAN",
      "ONNX Runtime",
      "AWS Lambda",
      "EC2",
      "CloudWatch",
      "LiDAR",
    ],
  },
  {
    date: "Jul 2023 — Jul 2024",
    place: "Bengaluru, India",
    role: "Solutions Engineer Intern",
    company: "TELUS Digital",
    logo: "/assets/telus-logo.png",
    logoClass: "telus",
    bullets: [
      "Improved COMET score by 15% over the baseline on domain-specific, low-resource English–Nordic machine translation by fine-tuning a Hugging Face MarianMT Transformer with LoRA on a 100K-sentence parallel corpus.",
      "Reduced dataset volume by 70% while preserving 90% of semantic coverage by building a data-pruning pipeline that removes near-duplicate images using DINOv2 embeddings and cosine similarity.",
    ],
    tags: ["Hugging Face", "LoRA", "MarianMT", "DINOv2", "COMET"],
  },
  {
    date: "May 2022 — Jul 2022",
    place: "Secunderabad, India",
    role: "Project Intern",
    company: "Military College of Electronics and Mechanical Engineering",
    logo: "/assets/mceme-logo.png",
    logoClass: "mceme",
    bullets: [
      "Reached 87.2% mAP@0.5 by fine-tuning a pretrained YOLOv5 model to classify drones from birds on an annotated 1,500-image aerial dataset, using image augmentation.",
    ],
    tags: ["YOLOv5", "Computer Vision", "Deep Learning"],
  },
];

const projects = [
  {
    title: "BrandCast",
    category: "Multimodal Agents · Generative AI",
    description:
      "Turns any brand's website into a finished 15-second TV ad, grounded in facts from the brand's own site.",
    bullets: [
      "Built a multi-agent LangGraph pipeline (Playwright crawl, structured extraction, knowledge graph, hybrid retrieval, Copywriter–Critic loop, Piper TTS, ffmpeg render) that produces a 15-second CTV ad from a brand URL in under 3 minutes for ~$0.03.",
      "Grounded scripts in a Neo4j knowledge graph and BM25 + bge-small hybrid retrieval with Reciprocal Rank Fusion (recall@3 0.69 to 0.78), cutting unsupported claims from 13% to 1% and raising brief coverage from 27% to 84% over an ungrounded baseline.",
      "Designed a CLIP-to-Claude-vision image funnel that sends only 21% of 1,632 images to the VLM while raising usable-image recall from 83% to 93%; multimodal extraction (page text + screenshot) lifted product recall from 0.29 to 0.82.",
    ],
    tags: ["LangGraph", "MCP", "Claude API", "Hybrid RAG", "Neo4j", "CLIP", "FastAPI", "Docker"],
    github: "https://github.com/RrHemanth/brand-ad-agents",
    visual: (
      <video
        src="/assets/brandcast.mp4"
        poster="/assets/brandcast-poster.jpg"
        className="project-image"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        ref={(el) => {
          // React doesn't always set the muted attribute, which blocks autoplay
          if (el) {
            el.muted = true;
            el.play().catch(() => {});
          }
        }}
        aria-label="A 15-second Krispy Kreme ad generated by BrandCast"
      />
    ),
  },
  {
    title: "MovieLens 25M Recommender",
    category: "Recommender Systems · ML Systems",
    description:
      "A two-stage recommender on 25M ratings, taken from raw data to a monitored service.",
    bullets: [
      "Built a two-stage recommender where ALS matrix factorization (PySpark) and recent popularity generate ~150 candidates per user and a LightGBM re-ranker picks the top 10, improving NDCG@10 by 49% over popularity and 13% over ALS alone on a held-out 2019 test year.",
      "Handled cold start by folding new users into the ALS taste space from 5 ratings without retraining, lifting NDCG@10 by 7% with ~100× more catalog coverage; all gains significant under paired bootstrap and sign-flip tests (p < 0.001).",
      "Served the model through a FastAPI service in Docker (192 MB image) with MLflow tracking, PSI/KS drift monitoring, a drift-triggered GitHub Actions retraining workflow and 79 automated tests.",
    ],
    tags: ["PySpark ALS", "LightGBM", "MLflow", "FastAPI", "Docker", "GitHub Actions"],
    github: "https://github.com/RrHemanth/movielens-recsys",
    visual: <RecsysVisual />,
  },
  {
    title: "Self-Improving RAG Agent",
    category: "NLP · Generative AI",
    description:
      "A question-answering agent that learns from its retrieval mistakes and adapts how it searches.",
    bullets: [
      "Improved Mean Reciprocal Rank (MRR) by 16% over dense-only RAG on 64 held-out queries by building an adaptive agent with LangChain that combines dense embeddings, BM25 hybrid search, query rewriting and cross-encoder reranking.",
      "Matched exhaustive strategy-search quality with 22% fewer strategy attempts and 30% lower latency by routing each query to a retrieval strategy chosen from past outcomes stored in experience memory.",
      "Automated retrieval-failure diagnosis with an LLM-as-a-judge evaluation loop that scores retrieval relevance and answer faithfulness as structured JSON outputs.",
    ],
    tags: ["LangChain", "BM25", "FAISS", "Cross-Encoder Reranking", "LLM-as-a-Judge"],
    github: "https://github.com/RrHemanth/self-improving-rag",
    visual: <RagVisual />,
  },
  {
    title: "Video Anonymization Pipeline",
    category: "Computer Vision · Deep Learning",
    description:
      "Detects, tracks and blurs faces and license plates in video, consistently across frames.",
    bullets: [
      "Built a privacy-focused pipeline that detects, tracks and blurs faces and license plates using two YOLO detectors and BoT-SORT, with gap interpolation, box smoothing and an optional audit log of applied blur regions.",
      "Achieved 97.9% mean blur coverage across 601 labeled license plates and 100% plate detection recall (IoU 0.5, 120 sampled instances) on the public FANVID dataset.",
      "Achieved 5.5× faster inference than CPU by benchmarking PyTorch (Apple MPS), ONNX Runtime and Core ML on an Apple M3 Pro, then served the model through an async FastAPI service with job tracking and a frontend browser demo for end-to-end user interaction.",
    ],
    tags: ["YOLOv11", "BoT-SORT", "ONNX Runtime", "Core ML", "FastAPI"],
    github: "https://github.com/RrHemanth/video-anonymization-system",
    visual: (
      <img
        src="/assets/video-anonymization.png"
        alt="Video anonymization showing detections before processing and blurred faces and license plates after anonymization"
        className="project-image"
      />
    ),
  },
];

const skillGroups = [
  {
    title: "Machine Learning & AI",
    skills: [
      ["PyTorch", devicon("pytorch/pytorch-original.svg")],
      ["TensorFlow", devicon("tensorflow/tensorflow-original.svg")],
      ["Scikit-learn", devicon("scikitlearn/scikitlearn-original.svg")],
      ["Hugging Face", "https://huggingface.co/front/assets/huggingface_logo-noborder.svg"],
      ["Transformers", "https://huggingface.co/front/assets/huggingface_logo-noborder.svg"],
      ["LangChain", simple("langchain")],
      ["LangGraph", simple("langchain")],
      ["MCP", simple("anthropic")],
    ],
  },
  {
    title: "ML Systems & Cloud",
    skills: [
      ["CUDA", simple("nvidia")],
      ["MLX", simple("apple")],
      ["MLflow", simple("mlflow")],
      ["AWS", "/assets/aws-logo.png"],
      ["Azure", devicon("azure/azure-original.svg")],
      ["Neo4j", devicon("neo4j/neo4j-original.svg")],
      ["Apache Kafka", devicon("apachekafka/apachekafka-original.svg")],
      ["Docker", devicon("docker/docker-original.svg")],
      ["FastAPI", devicon("fastapi/fastapi-original.svg")],
    ],
  },
  {
    title: "Programming & Development",
    skills: [
      ["Python", devicon("python/python-original.svg")],
      ["SQL", devicon("azuresqldatabase/azuresqldatabase-original.svg")],
      ["JavaScript", devicon("javascript/javascript-original.svg")],
      ["MATLAB", devicon("matlab/matlab-original.svg")],
      ["VS Code", devicon("vscode/vscode-original.svg")],
      ["Git", devicon("git/git-original.svg")],
      ["Jupyter", devicon("jupyter/jupyter-original.svg")],
    ],
  },
];

/* -------------------------------------------------------------------------- */

export default function App() {
  useEffect(() => {
    const nodes = document.querySelectorAll("[data-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    nodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="site">
      <header>
        <nav className="container nav">
          <a href="#home" className="brand">
            Hemanth <span>Reddy</span>
          </a>

          <div className="navlinks">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>

          <a className="resume" href="/resume.pdf" target="_blank">
            Resume ↓
          </a>
        </nav>
      </header>

      {/* HERO */}

      <section id="home" className="hero grid-bg">
        <DataWave />

        <div className="container hero-inner">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow">MACHINE LEARNING ENGINEER</p>

            <h1>
              Hello, I’m
              <br />
              <span>Hemanth Reddy.</span>
            </h1>

            <h2>
              I build LLM systems and production ML pipelines.
            </h2>

            <p className="lead">
              M.S. Applied Machine Learning student at the University of
              Maryland with professional experience building ML pipelines,
              models, and production infrastructure.
            </p>

            <div className="actions">
              <a className="primary" href="#contact">
                Contact Me <Arrow />
              </a>

              <a className="secondary" href="#projects">
                View My Work <Arrow />
              </a>
            </div>

            <div className="socials">
              <a href={LINKEDIN} target="_blank" aria-label="LinkedIn">
                <LinkedinIcon />
              </a>

              <a href={GITHUB} target="_blank" aria-label="GitHub">
                <GithubIcon />
              </a>

              <a
                href="mailto:reddyreddyhemanth2002@gmail.com"
                aria-label="Email"
              >
                <MailIcon />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}

      <section id="about" className="section grid-bg">
        <div className="container about">
          <div className="about-copy" data-reveal>
            <p className="eyebrow">ABOUT ME</p>

            <h2>Building ML systems end-to-end.</h2>

            <p>
              I am a Master's student in Applied Machine Learning at the
              University of Maryland. My current focus is on LLM systems,
              specifically retrieval-augmented generation, multi-agent
              pipelines, and multimodal models.
            </p>

            <p>
              Before my Master's, I spent about three years at TELUS Digital
              building machine learning systems, mostly for autonomous driving
              data. My experience spans computer vision, NLP, and generative
              AI. I have worked on synthetic data generation with diffusion
              models, machine translation, and LiDAR data pipelines. This gave
              me a solid understanding of what it takes to move a model from
              an experiment to a reliable production system.
            </p>

            <p>
              I finished my undergrad at BITS Pilani in Mechanical
              Engineering. I enjoy working across the entire ML lifecycle,
              from data and modeling to evaluation and deployment.
            </p>

            <a className="outline-btn" href="/resume.pdf" target="_blank">
              Download Resume ↓
            </a>
          </div>

          <div className="about-panels">
            <article className="education panel" data-reveal>
              <h3>Education</h3>

              <div className="school">
                <div className="school-logo">
                  <img src="/assets/umd-logo.png" alt="University of Maryland" />
                </div>

                <div>
                  <strong>M.S. Applied Machine Learning</strong>
                  <span>University of Maryland</span>
                  <small>Aug 2026 — May 2028 (Expected)</small>
                  <small>GPA: 4.0/4.0</small>
                </div>
              </div>

              <div className="school">
                <div className="school-logo">
                  <img src="/assets/bits-logo.png" alt="BITS Pilani" />
                </div>

                <div>
                  <strong>B.E. Mechanical Engineering</strong>
                  <span>BITS Pilani, Hyderabad Campus</span>
                  <small>Aug 2020 — May 2024</small>
                  <small>CGPA: 8.31/10</small>
                </div>
              </div>
            </article>

            <article className="panel" data-reveal>
              <span className="panel-icon">◈</span>
              <h3>Previous Work</h3>

              <ul className="focus">
                <li>Computer Vision</li>
                <li>NLP & LLMs</li>
                <li>Generative AI</li>
                <li>ML Systems</li>
              </ul>
            </article>

            <article className="panel" data-reveal>
              <span className="panel-icon">◎</span>
              <h3>Current Focus</h3>

              <ul className="focus">
                <li>LLM Agents & RAG</li>
                <li>Vision-Language Models</li>
                <li>Multimodal ML</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}

      <section id="experience" className="section grid-bg">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">PROFESSIONAL EXPERIENCE</p>
            <h2>Where I’ve built.</h2>
          </div>

          <div className="timeline">
            {experiences.map((exp, i) => (
              <article
                className="experience"
                key={exp.role}
                data-reveal
                style={{ "--delay": `${i * 80}ms` } as React.CSSProperties}
              >
                <div className="experience-date">
                  <strong>{exp.date}</strong>
                  <span>{exp.place}</span>
                </div>

                <div className="timeline-point">
                  <i />
                </div>

                <div className="experience-card">
                  <div className={`company-logo ${exp.logoClass}`}>
                    <img src={exp.logo} alt={exp.company} />
                  </div>

                  <div className="experience-content">
                    <h3>{exp.role}</h3>
                    <p className="company">{exp.company}</p>

                    <ul>
                      {exp.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>

                    <div className="tags">
                      {exp.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}

      <section id="projects" className="section grid-bg">
        <div className="container">
          <div className="projects-heading" data-reveal>
            <div>
              <p className="eyebrow">SELECTED WORK</p>
              <h2>Projects</h2>
            </div>

            <a className="outline-btn" href={GITHUB} target="_blank">
              View GitHub <Arrow />
            </a>
          </div>

          <div className="project-grid">
            {projects.map((project, i) => (
              <article
                className="project"
                key={project.title}
                data-reveal
                style={{ "--delay": `${i * 70}ms` } as React.CSSProperties}
              >
                <div className="project-visual">{project.visual}</div>

                <div className="project-info">
                  <h3>{project.title}</h3>

                  <span className="project-type">{project.category}</span>

                  <p>{project.description}</p>

                  <ul>
                    {project.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  {project.github && (
                    <a className="source" href={project.github} target="_blank">
                      <Icon>
                        <GithubIcon />
                      </Icon>
                      Source Code <Arrow />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}

      <section id="skills" className="section grid-bg">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">TECH STACK</p>
            <h2>Skills & Technologies</h2>

            <p className="section-description">
              Tools I use across model development, experimentation,
              deployment, and ML engineering.
            </p>
          </div>

          <div className="skill-groups">
            {skillGroups.map((group, groupIndex) => (
              <article
                className="skill-group"
                key={group.title}
                data-reveal
                style={
                  {
                    "--delay": `${groupIndex * 80}ms`,
                  } as React.CSSProperties
                }
              >
                <h3>{group.title}</h3>

                <div className="skills">
                  {group.skills.map(([name, logo]) => (
                    <div className="skill" key={name}>
                      <div className={`skill-logo ${name === "AWS" ? "aws-skill" : ""}`}>
                        <img src={logo} alt={`${name} logo`} />
                      </div>

                      <span>{name}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}

      <section id="contact" className="section contact grid-bg">
        <div className="container contact-grid">
          <div data-reveal>
            <p className="eyebrow">GET IN TOUCH</p>
            <h2>Let’s Connect</h2>

            <p className="section-description">
              Feel free to reach out about machine learning, AI engineering,
              research, or opportunities to work together.
            </p>

            <div className="contact-items">
              <a href="mailto:reddyreddyhemanth2002@gmail.com">
                <MailIcon />
                <span>
                  <small>Email</small>
                  reddyreddyhemanth2002@gmail.com
                </span>
              </a>

              <div>
                <b>⌖</b>
                <span>
                  <small>Location</small>
                  College Park, Maryland
                </span>
              </div>
            </div>
          </div>

          <div className="terminal" data-reveal>
            <div className="terminal-bar">
              <i />
              <i />
              <i />
              <span>hemanth@ml:~</span>
            </div>

            <pre>
              <span>$</span> current_focus{"\n"}
              <b>→</b> LLM Agents & RAG{"\n"}
              <b>→</b> Vision-Language Models{"\n"}
              <b>→</b> Multimodal ML{"\n\n"}
              <span>$</span> status{"\n"}
              <b>→</b> building, learning, shipping_
            </pre>
          </div>
        </div>
      </section>

      <footer>
        <div className="container footer">
          <span>© 2026 Hemanth Reddy</span>

          <div className="socials">
            <a href={LINKEDIN} target="_blank">
              <LinkedinIcon />
            </a>
            <a href={GITHUB} target="_blank">
              <GithubIcon />
            </a>
            <a href="mailto:reddyreddyhemanth2002@gmail.com">
              <MailIcon />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}