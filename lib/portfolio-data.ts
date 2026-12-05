import type { LucideIcon } from "lucide-react"
import {
  Binary,
  Bot,
  Box,
  BrainCircuit,
  Code2,
  Cpu,
  Languages,
  Microscope,
  PersonStanding,
  ScanSearch,
  Users,
} from "lucide-react"

// Single source of truth for all portfolio text.
// Only publish information that is confirmed and cleared for public release.

export const profile = {
  name: "Takahiro Higuchi",
  logoMain: "TAKAHIRO",
  logoSuffix: "DEV",
  location: "Fukuoka, JP",
  github: "https://github.com/takahigu322",
  x: "https://x.com/takahigu322",
}

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Learning", href: "#learning" },
  { label: "Contact", href: "#contact" },
] as const

export const hero = {
  badge: "Ph.D. Candidate & AI Vision Engineer — Fukuoka, JP",
  line1: "Takahiro Higuchi.",
  line2: "Vision AI & Robotics.",
  subtitle:
    "AI・画像処理エンジニア × 社会人博士。深層学習による産業用外観検査・異常検知の研究から、ロボットアーム統合・PoCの社会実装までを一貫して手がけています。",
}

export type ConsoleLog = { status: "ACCEPTED" | "PRESENTED" | "EXHIBITED" | "PASSED"; text: string }

export const heroConsole = {
  model: "AnomalyVFM / DINOv3-PatchCore",
  imageAuroc: 99.4,
  latencyMs: 18.4,
  // Set to false to hide the metric values until evaluation conditions are published.
  showMetrics: true,
  metricsNote: "* Reference values for illustration — not a published benchmark result.",
  logs: [
    { status: "ACCEPTED", text: "JSPE Journal Paper (2026.05)" },
    { status: "PRESENTED", text: "ICPE 2026 Nagoya" },
    { status: "EXHIBITED", text: "Manufacturing World Osaka 2026" },
    { status: "PASSED", text: "Image Processing Engineer Expert" },
  ] satisfies ConsoleLog[],
}

export const highlights = [
  { value: "Ph.D. D2", label: "社会人博士", detail: "2028年3月 修了予定" },
  { value: "2+", label: "国際学会発表 & 査読論文採択", detail: "LEM21 2025 / ICPE 2026" },
  { value: "Expert", label: "画像処理エンジニア検定 エキスパート", detail: "G検定 保有" },
  { value: "LENS", label: "若手CV研究者コミュニティ", detail: "運営メンバー" },
]

export const aboutTerminal = [
  {
    command: "whoami",
    output: "Takahiro Higuchi — AI & Computer Vision Engineer / Ph.D. Candidate",
  },
  {
    command: "cat profile.txt",
    output:
      "福岡を拠点にAI・画像処理エンジニアとして勤務しながら、大学院（博士後期課程）で産業用製品の自動外観検査を研究。数値流体力学（CFD）研究（修士）とメーカー勤務を経て、現在は異常検知・光学系キャリブレーション・ROS2ロボット統合までを一気通貫で開発。",
  },
  {
    command: "ls affiliations/",
    output: "JSME/  JSPE/  LENS_Community/",
  },
]

export const aboutCards: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Microscope,
    title: "Research",
    description: "博士後期課程で、産業用製品の自動外観検査・深層学習による異常検知を研究。",
  },
  {
    icon: Cpu,
    title: "Engineering",
    description: "異常検知モデル・光学系キャリブレーション・ROS2ロボット統合までを一気通貫で開発。",
  },
  {
    icon: Users,
    title: "Community",
    description: "若手CV研究者コミュニティ「LENS」運営メンバー。JSME / JSPE 所属。",
  },
]

export const skillTabs = [
  {
    key: "cv",
    label: "CV & Anomaly Detection",
    file: "anomaly_pipeline.py",
    code: `# pseudo-code: visual inspection pipeline
import torch, cv2
from anomalib.models import Patchcore, EfficientAd

backbone = load_backbone("dinov3")
model = Patchcore(backbone=backbone)

def inspect(frame):
    img = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    score, anomaly_map = model.predict(img)
    mask = sam.segment(anomaly_map > threshold)
    return score, mask

# also: EfficientAD / UniNet / DeepLabv3+ / MediaPipe`,
    tags: [
      "PyTorch",
      "Anomalib",
      "DINOv3",
      "PatchCore",
      "EfficientAD",
      "UniNet",
      "SAM",
      "DeepLabv3+",
      "OpenCV",
      "MediaPipe",
    ],
  },
  {
    key: "robotics",
    label: "Robotics & Optics",
    file: "inspection.launch.py",
    code: `# pseudo-code: ROS2 inspection cell
from launch import LaunchDescription
from launch_ros.actions import Node

def generate_launch_description():
    return LaunchDescription([
        Node(package="dobot_driver", executable="arm_node"),
        Node(package="vision", executable="camera_node",
             parameters=[{"camera": "Shodensha CS500-GC"}]),
        Node(package="vision", executable="anomaly_node"),
    ])

# background: CFD (M.S. research) / MATLAB`,
    tags: ["ROS2", "Dobot", "Industrial Camera", "Lighting Design", "Optical Calibration", "CFD", "MATLAB"],
  },
  {
    key: "mlops",
    label: "MLOps & Web",
    file: "workflow.yaml",
    code: `# pseudo-config: tooling overview
experiment:
  tracker: wandb
  vcs: git + github
automation:
  - scraping: python
  - office: google-apps-script
  - knowledge: rag
web:
  stack: [next.js, typescript, tailwindcss]`,
    tags: ["Python", "Git & GitHub", "Weights & Biases", "RAG", "Web Scraping", "Google Apps Script", "Next.js", "TypeScript"],
  },
] as const

export type SkillTabKey = (typeof skillTabs)[number]["key"]

export const projects: {
  icon: LucideIcon
  status: string
  title: string
  summary: string
  tags: string[]
}[] = [
  {
    icon: ScanSearch,
    status: "Published",
    title: "ロボットアーム統合型・自動外観検査システム",
    summary:
      "Dobotロボットアーム・ROS2・産業用光学系と深層学習異常検知を統合し、ネジの自動検査を実現。ICPE 2026国際学会発表、精密工学会査読論文採択。",
    tags: ["PyTorch", "ROS2", "Dobot", "OpenCV", "Optics"],
  },
  {
    icon: BrainCircuit,
    status: "In Progress",
    title: "独自異常検知ベンチマーク & PoC基盤",
    summary:
      "DINOv2/v3・AnomalyVFM等の基盤モデルやGaborフィルタ融合を横断比較できる独自検証フレームワークを構築。事業化PoCおよびMVA 2027論文投稿を推進中。",
    tags: ["Anomalib", "DINOv3", "AnomalyVFM", "W&B", "Python"],
  },
  {
    icon: PersonStanding,
    status: "Prototype / LT",
    title: "野球バッティングフォーム動作解析プロトタイプ",
    summary:
      "40本の動画からMediaPipe Poseで骨格情報を抽出し、GRU/LSTMワールドモデルを用いてフォーム解析・予測を行うデモアプリを開発しLT登壇。",
    tags: ["MediaPipe", "GRU/LSTM", "PyTorch", "World Model"],
  },
]

export const experience: {
  period: string
  periodNote?: string
  title: string
  role?: string
  description: string
}[] = [
  {
    period: "2025 – Present",
    periodNote: "〜2028.03 修了予定",
    title: "博士後期課程（社会人博士 D2）",
    description:
      "産業用製品の自動外観検査・異常検知を研究。精密工学会 査読論文採択（2026.05）、国際学会発表（LEM21 2025 JAMDSM推薦 / ICPE 2026）。",
  },
  {
    period: "Present",
    title: "AI・画像処理エンジニア",
    role: "バックエンドエンジニア",
    description: "データ連携基盤の開発・産業用マシンビジョン・深層学習異常検知の研究開発・PoC実装を担当。",
  },
  {
    period: "2026 – Present",
    title: "若手CV研究者コミュニティ「LENS」",
    role: "運営メンバー",
    description: "コンピュータビジョン分野の若手コミュニティ運営に参画。",
  },
  {
    period: "2025 – 2026",
    title: "東京大学 松尾研究室 各種講座 修了",
    description: "GCI / Deep Learning基礎 / Physical AI / 深層学習 を修了。",
  },
  {
    period: "Past",
    title: "地元メーカー勤務 ← 大学院 修士課程",
    description: "大学院（修士課程）で数値流体力学（CFD）を研究し、修了後に地元メーカーに勤務。",
  },
]

export const learning: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Box,
    title: "3D Vision & 3D Anomaly Detection",
    description: "3D Gaussian Splatting / Photogrammetry / Blender による3次元再構成と検査応用",
  },
  {
    icon: BrainCircuit,
    title: "Non-LLM AutoML & Meta-Learning",
    description: "産業検査データに対して最適なモデルを自動選定するメタ学習設計",
  },
  {
    icon: Bot,
    title: "AI Agents / RAG / MCP",
    description: "Model Context Protocol (MCP) とRAGを用いた次世代AIワークフロー",
  },
  {
    icon: Code2,
    title: "Modern Frontend Engineering",
    description: "Next.js 16 / React 19 / TypeScript / Tailwind CSS によるデモ・ポートフォリオ開発",
  },
  {
    icon: Binary,
    title: "Algorithms & Competitive Programming",
    description: "LeetCode / AtCoder での実装力・計算量最適化の鍛錬",
  },
  {
    icon: Languages,
    title: "Global Communication (English)",
    description: "国際学会発表・海外キャリアを見据えた IELTS・実践英語トレーニング",
  },
]
