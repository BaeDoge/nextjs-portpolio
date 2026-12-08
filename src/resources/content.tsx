import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";
import { CONTACT_EMAIL } from "./contact";

const person: Person = {
  firstName: "Seung Ho",
  lastName: "Bae",
  name: `Seung Ho Bae`,
  role: "AI Platform Engineer",
  avatar: "/images/avatar.jpg",
  avatar_wide: "/images/avatar_wide.jpg",
  email: CONTACT_EMAIL,
  location: "Asia/Seoul", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Korean"], // optional: Leave the array empty if you don't want to display languages
};

// 구독 폼은 블로그 하단의 BlogFooterWidget(Supabase 저장)을 사용합니다.
// 아래 항목은 Mailchimp 컴포넌트용 설정이며 사용하지 않아 비활성화했습니다.
const newsletter: Newsletter = {
  display: false,
  title: <>새 글 알림</>,
  description: <>새 기술 글이 올라오면 이메일로 알려드립니다.</>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/BaeDoge",
    essential: false,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/seung-ho-bae-7392b7282/",
    essential: true,
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/cl0ge/",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Challenge-Oriented Developer,<br/>배승호 입니다.</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">AI Platform Engineer</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          KB Kookmin Bank
        </Text>
      </Row>
    ),
    href: "/work/ai-lms-platform",
  },
  subline: (
    <>
</>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: true,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: `mailto:${CONTACT_EMAIL}?subject=포트폴리오 보고 연락드립니다.`,
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        <strong>KB국민은행 고객컨택혁신부</strong>에서 Python 기반의 챗봇·콜봇과 비대면 금융 AI 서비스를 개발하고 운영하고 있습니다.
        <br /><br />
        고객용·직원용 챗봇과 콜봇의 학습 데이터 및 운영 정보를 통합하는 AI 학습관리 플랫폼을 개발했습니다. 공통 온톨로지 구조와 질의 분석 기능을 설계했고, 생성형 챗봇 전환 이후에는 Ragas 기반 답변 평가 기능을 추가해 기존 ML 챗봇과 생성형 챗봇의 응답을 함께 검증할 수 있도록 했습니다.
        <br /><br />
        금융 문서 처리에 기존 파서가 가진 한계를 개선하기 위해 Qwen3-VL 기반 파서를 개발하고, PDF 처리와 프롬프트, 후처리 및 검증 과정을 구성해 5천 건이 넘는 문서의 지식베이스 구축을 지원했습니다. 현재는 KB 화상상담시스템과 관련 영상통화 인증 업무의 개발 및 운영을 맡고 있습니다.
        <br /><br />
        <span style={{
          display: "block",
          marginTop: "4px",
          paddingLeft: "14px",
          borderLeft: "2px solid var(--neutral-alpha-medium)",
          fontSize: "0.88em",
          lineHeight: 1.8,
          color: "var(--neutral-on-background-weak)"
        }}>
          I&apos;m an AI Platform Engineer at KB Kookmin Bank. My work includes chatbot operations, AI evaluation, document parsing, and video-consultation services.
        </span>
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "KB국민은행 (KB Kookmin Bank)",
        timeframe: "2022.12 — Present",
        role: "AI Platform Engineer (대리, 고객컨택혁신부)",
        achievements: [
          <>
            <span data-experience-date>2026.05~현재</span>
            <strong data-experience-title>KB 화상상담시스템 신규 기능 개발·운영</strong><br/>
            프로젝트 팀 6~10명 규모로, 비대면 영상상담을 통한 금융상품 가입과 관련 금융서비스 제공 채널의 신규 기능 개발 및 운영을 담당합니다.
            <br />
            실명인증 영상통화와 신탁 신규 영상통화 시스템도 함께 운영하며, 현업 직원과 고객의 VOC를 반영한 서비스 개선을 수행합니다. 신분증 진위확인과 얼굴 대조를 포함한 본인확인 절차 관련 기능도 담당합니다.
            <a href="https://www.bizwnews.com/news/articleView.html?idxno=134113" target="_blank" rel="noopener noreferrer"
               style={{ color: "var(--brand-on-background-medium)" }}>
              &nbsp;&nbsp;Link &rarr;
            </a>
          </>,
          <>
            <span data-experience-date>2026.04~2026.05</span>
            <strong data-experience-title>KB 고객용 챗봇 생성형 AI Agent 개발</strong><br/>
            기존 rule-based 챗봇을 고객 질문의 맥락과 의도를 반영하는 생성형 답변 구조로 전환하는 프로젝트입니다.
            <br />
            프로젝트 팀 11~20명 규모로, Agent 개발과 상품설명서·약관 등 주제별 문서의 RAG 지식베이스 및 임베딩 구축, Agent 응답 성능평가를 담당했습니다. 금융 문서 파서의 한계를 개선하기 위해 Qwen3-VL 기반 파서를 개발하고 5천 건이 넘는 문서의 지식베이스 구축을 지원했습니다.
            <a href="https://www.etnews.com/20260326000047" target="_blank" rel="noopener noreferrer"
              style={{ color: "var(--brand-on-background-medium)" }}>
              &nbsp;&nbsp;Link &rarr;
            </a>
          </>,
          <>
            <span data-experience-date>2025.06~2026.03</span>
            <strong data-experience-title>AI 학습관리 플랫폼 개발</strong><br/>
            고객용 챗봇, 직원용 챗봇, 콜봇의 학습데이터와 운영 작업을 통합 관리해 채널별 수기 업무와 중복 관리를 줄이는 사내 플랫폼입니다.
            <br />
            후배 개발자 1명과 함께한 2인 개발 프로젝트로, 인프라·클라우드·웹서버·AI 모델·분석 기능 등 개발 대부분을 담당했습니다. 여러 채널의 데이터를 연결하는 공통 온톨로지 구조와 질의 유형·급증 질의·Fallback 분석 기능을 구현했습니다. 생성형 챗봇 전환 이후에는 Ragas 기반 평가 기능을 추가해 기존 ML 챗봇과 생성형 챗봇의 응답을 함께 검증할 수 있도록 했으며, 현업 사용자 5명이 활용하고 있습니다.
            <a href="https://www.etnews.com/20250914000047" target="_blank" rel="noopener noreferrer"
               style={{ color: "var(--brand-on-background-medium)" }}>
              &nbsp;&nbsp;Link &rarr;
            </a>
          </>,
          <>
            <span data-experience-date>2022.12~2024.09</span>
            <strong data-experience-title>금융AI센터 — 실사 아바타 기반 AI 금융비서 개발·운영</strong><br/>
            프로젝트 팀 11~20명 규모로, NLP·Vision·Hub 서버의 개발과 유지보수, AWS EKS·Kubernetes 기반 인프라 및 학습데이터 운영을 담당했습니다.
            <br />
            Lambda 스케줄링과 HPA를 적용해 클라우드 운영 비용을 30% 절감하고, 내부망 Jira·Jenkins 기반 DevOps 및 CI/CD 파이프라인을 구축했습니다.
            <a href="https://www.etnews.com/20240306000220" target="_blank" rel="noopener noreferrer"
               style={{ color: "var(--brand-on-background-medium)" }}>
              &nbsp;&nbsp;Link &rarr;
            </a>
          </>,
        ],
        images: [
          {
            src: "/news/hwasang.png",
            alt: "KB화상상담시스템",
            width: 5,
            height: 10,
          },
          {
            src: "/news/chatbot.png",
            alt: "직원용 챗봇 생성형 AI 현대화",
            width: 5,
            height: 10,
          },
          {
            src: "/news/genai.png",
            alt: "고객용 챗봇 생성형 AI 현대화",
            width: 5,
            height: 10,
          },
          {
            src: "/news/ai-lms.jpg",
            alt: "AI학습관리시스템 개발",
            width: 5,
            height: 10,
          },
          {
            src: "/news/ai-assistant.png",
            alt: "AI금융비서 서비스 개발",
            width: 5,
            height: 10,
          },
        ],
      },
      {
        company: "ETRI (한국전자통신연구원)",
        timeframe: "2022.07 — 2022.08",
        role: "Research Intern — Medical IT Convergence Lab",
        achievements: [
          <>
            PPG·ECG 생체신호 기반 혈압 추정 딥러닝 모델 개발.<br />
            Multi Camera Calibration · Multi Person Skeleton Detection 연구.
          </>,
        ],
        images: [],
      },
      {
        company: "Qisens AI",
        timeframe: "2022.03 — 2022.06",
        role: "AI Engineer Intern (ICT 학부인턴십)",
        achievements: [
          <>
            항공 영상 객체 Segmentation 모델 개발 및 최적화.<br />
            그림자 제거 GAN 모델 적용으로 영상 전처리 성능 개선.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "영남대학교 (Yeungnam University)",
        description: (
          <>
            정보통신공학과 학사 졸업 2017.03 – 2023.02 · 전공 GPA <strong>4.46 / 4.5</strong><br/>
            전체 GPA 4.2 / 4.5<br />
            전액장학금 (Full-ride scholarship)<br />
            MCL 학부연구원 · 한국통신학회·대한임베디드공학회 논문 5편 기여<br /><br />
          </>
        ),
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical Skills",
    skills: [
      {
        title: "AI & Machine Learning",
        description: (
          <>
            <strong>LLM, RAG, AI Agent</strong>, Computer Vision
            <br />
            PyTorch, TensorFlow, NLP pipelines, OpenCV and model evaluation.
          </>
        ),
        images: [],
      },
      {
        title: "Backend & Full Stack",
        description: (
          <>
            <strong>Python (Flask, FastAPI)</strong>, JavaScript / Next.js, React, HTMX
            <br />
            REST API design, MySQL, MongoDB and Shell scripting.
          </>
        ),
        images: [],
      },
      {
        title: "Cloud & Infrastructure",
        description: (
          <>
            <strong>AWS (EC2, S3, EKS), Kubernetes</strong>, Docker
            <br />
            CI/CD pipelines, Linux operations and DevOps practices.
          </>
        ),
        images: [],
      },
    ],
  },
  awards: {
    display: true,
    title: "Awards",
    items: [
      { title: "AI Agent 개발 경진대회", award: "장려상", year: "2024", org: "KB Kookmin Bank" },
      { title: "임베디드 SW 경진대회", award: "대표이사상", year: "2021", org: "교육부" },
      { title: "SK AI Challenge for Our Society", award: "우수상", year: "2021", org: "SK" },
      { title: "KB국민은행 AI Challenge", award: "우수상", year: "2021", org: "KB Kookmin Bank",},
      { title: "경상북도 공공데이터 AI 공모전", award: "우수상", year: "2021", org: "경상북도" },
      { title: "해양경찰 데이터 활용 공모전", award: "우수상", year: "2021", org: "해양경찰청" },
      { title: "영남대학교 IoT 경진대회", award: "최우수상", year: "2021", org: "영남대학교" },
      { title: "경찰청 인권영화제 공모전", award: "우수상", year: "2021", org: "경찰청" },
      { title: "AI Speaker 데이터분석 경진대회", award: "Creativity상", year: "2021", org: "산업통상자원부" },
      { title: "인공지능 학습용 데이터 활용 공모전", award: "입상", year: "2021", org: "과학기술정보통신부" },
      { title: "청소년 안전문화 콘텐츠 공모전", award: "우수상", year: "2021", org: "경상북도" },
    ],
  },

  publications: {
    display: false,
    title: "Study",
    items: [
      {
        title: "STM 이용 확대를 위한 신기술 활용 방안",
        venue: "한국지능정보시스템학회",
        year: "2023",
        description: "STM 활용 확대를 위한 신기술 적용 방안 제안",
      },
      {
        title: "PPG 기반 딥러닝 혈압 추정 연구",
        venue: "한국통신학회 (KCA)",
        year: "2022",
        description: "PPG 신호의 형태·Time-Domain 특징을 활용한 혈압 추정 딥러닝 모델",
      },
      {
        title: "비접촉 광학식 주행거리계를 이용한 배관 손상 위치 추정",
        venue: "한국통신학회 (KCA)",
        year: "2022",
        description: "광학 센서 기반 배관 내부 손상 탐지 알고리즘",
      },
      {
        title: "딥러닝 기반 양치질 습관 분석 시스템 (우수논문상)",
        venue: "대한임베디드공학회 추계학술대회",
        year: "2021",
        description: "비전 센서로 양치 방향·미흡 부위를 실시간 분석하는 시스템",
      },
      {
        title: "ADHD Prediction using VibraImage Technology",
        venue: "대한임베디드공학회",
        year: "2022",
        description: "영상 기반 안면 움직임으로 아동 ADHD 의심군을 분류하는 딥러닝 모델",
      },
      {
        title: "세그멘테이션 기반 항공사진 분석 모델 최적화",
        venue: "대한임베디드공학회",
        year: "2022",
        description: "항공 영상에서 도로·주차장 분할 세그멘테이션 모델 최적화 연구",
      },
    ],
  },
};
const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: `Blogs – ${person.name}`,
  description: `Read what ${person.name} has been up to recently`,
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,

  images: [
    // KB 활동
    { src: "/projects/kb-ai-challenge/activity-1.jpg", alt: "KB AI Challenge1", orientation: "horizontal" },
    { src: "/projects/kb-ai-challenge/activity-2.jpg", alt: "KB AI Challenge2", orientation: "horizontal" },
    // 공모전
    { src: "/projects/sk-ai-challenge/sk-challenge.jpg",   alt: "SK AI Challenge", orientation: "horizontal" },
    { src: "/projects/embedded-sw/activity.jpg",        alt: "임베디드SW 경진대회", orientation: "horizontal" },
    // 연구 / 인턴
    { src: "/projects/etri-intern/ppg-research.jpg",    alt: "ETRI PPG 혈압 연구", orientation: "horizontal" },
    { src: "/projects/etri-intern/activity.jpg",        alt: "ETRI 연구소 인턴십", orientation: "horizontal" },
    { src: "/projects/etri-intern/activity2.jpg",        alt: "ETRI 연구소 인턴십2", orientation: "horizontal" },
    { src: "/projects/dongrami/activity.jpg",        alt: "공모전 발표", orientation: "horizontal" },
    { src: "/projects/adhd-research/activity.jpg",        alt: "학회 발표", orientation: "vertical" },
    // 활동
    // 스토리
    { src: "/story/story-2.jpg",                        alt: "대한임베디드공학회 ISET 2021 학회 포스터 발표", orientation: "vertical" },
    { src: "/story/story-3.png",                        alt: "임베디드 시스템 프로젝트 발표 (초음파 센서 기반 칫솔 사용 감지)", orientation: "horizontal" },
    { src: "/story/prj2.jpg",                        alt: "지하철 혼잡도 예측 프로젝트 발표", orientation: "horizontal" },
    { src: "/story/kb1.jpg",                        alt: "KB국민은행 제3회 A.I. Challenge 수상", orientation: "vertical" },
    { src: "/story/kb2.jpg",                        alt: "KB AI Challenge 결선 발표 무대 (팀 SteaM다리미)", orientation: "horizontal" },
    { src: "/story/kb3.jpg",                        alt: "KB AI Challenge 결선 발표 현장", orientation: "horizontal" },
    { src: "/story/its.jpg",                        alt: "영남대 MCL 연구실 동료들과 상장 수여식", orientation: "horizontal" },
  ]
};

export { person, social, newsletter, home, about, blog, work, gallery };
