import { Code2, Database, Layers, Server, Workflow, type LucideIcon } from 'lucide-react'
import type { ProjectKind } from '../components/ProjectThumbnail'

export type Locale = 'en' | 'vi'
export type AccentTone = 'emerald' | 'teal' | 'cyan' | 'gold' | 'ice'

export const CONTACT = {
  github: 'https://github.com/Phuocsiucap',
  githubHandle: 'github.com/Phuocsiucap',
  linkedin: 'https://www.linkedin.com/in/phuoc-nguyen-van-4716a337b/',
  email: 'nguyenvanphuoc09112004@gmail.com',
}

export const COMPANY = 'Công ty TNHH Đầu tư và Thương mại 3Nest'
export const TENURE = '12/2025 – 11/2026'

interface ProjectCopy {
  cardSubtitle: string
  detailTitle: string
  summary: string
  bullets: string[]
}

interface Project {
  kind: ProjectKind
  tone: AccentTone
  cardTitle: string
  role: string
  period: string
  stack: string[]
  repoUrl?: string
  liveUrl?: string
  employer?: string
  en: ProjectCopy
  vi: ProjectCopy
}

export const PROJECTS: Project[] = [
  {
    kind: 'mice',
    tone: 'emerald',
    cardTitle: 'HotelSonar',
    role: 'Full-stack Developer',
    employer: '3Nest',
    period: TENURE,
    liveUrl: 'https://hotelsonar.ai/',
    stack: ['NestJS', 'Prisma ORM', 'PostgreSQL', 'Archestra MCP Gateway', 'Python', 'React', 'TypeScript', 'Alibaba Cloud', 'Linux'],
    en: {
      cardSubtitle: 'AI customer research',
      detailTitle: 'HotelSonar · MICE management',
      summary: 'HotelSonar helps hotel teams research potential customers and identify sales opportunities using AI-assisted search and analysis.',
      bullets: [
        'Built NestJS services, modeled relationships with Prisma and PostgreSQL, and set up role-based access across modules.',
        'Automated customer data collection and processing with Python research tools.',
        'Connected React and TypeScript dashboards to the APIs so teams could review research results.',
        'Worked with Linux servers on Alibaba Cloud, including database backup and recovery.',
      ],
    },
    vi: {
      cardSubtitle: 'Phân tích khách hàng',
      detailTitle: 'HotelSonar · Quản lý MICE',
      summary: 'HotelSonar dùng AI để tìm kiếm và phân tích dữ liệu, giúp đội ngũ kinh doanh khách sạn xác định khách hàng tiềm năng.',
      bullets: [
        'Phát triển dịch vụ NestJS, thiết kế quan hệ dữ liệu với Prisma và PostgreSQL, phân quyền theo vai trò cho từng phân hệ.',
        'Dùng Python để tự động thu thập và xử lý dữ liệu khách hàng.',
        'Kết nối API với giao diện quản trị React và TypeScript để nhân viên tra cứu kết quả phân tích.',
        'Làm việc với máy chủ Linux trên Alibaba Cloud, bao gồm sao lưu và phục hồi cơ sở dữ liệu.',
      ],
    },
  },
  {
    kind: 'ai',
    tone: 'gold',
    cardTitle: 'AI Social Content',
    role: 'Solo Full-stack Developer',
    period: '07/2026',
    repoUrl: CONTACT.github + '/DATN',
    stack: ['FastAPI', 'React', 'TypeScript', 'Apache Kafka', 'PostgreSQL', 'pgvector', 'MongoDB', 'Docker', 'Remotion', 'OpenAI API', 'OAuth2'],
    en: {
      cardSubtitle: 'Video production',
      detailTitle: 'AI-powered social content platform',
      summary: 'My graduation thesis turns collected articles into video drafts. Editors can plan content, review each draft and schedule approved videos for TikTok and YouTube.',
      bullets: [
        'Filtered repeated articles by URL and content hash, then used embeddings stored with pgvector to match new ones to each channel’s topics.',
        'Connected FastAPI services through Kafka to run video production and publishing jobs asynchronously.',
        'Combined language models, speech synthesis, OCR and Remotion to produce scripts, voiceovers and videos.',
        'Built React dashboards for approvals and job monitoring, integrated OAuth2 publishing and packaged services with Docker.',
      ],
    },
    vi: {
      cardSubtitle: 'Sản xuất video',
      detailTitle: 'Nền tảng nội dung mạng xã hội tích hợp AI',
      summary: 'Đồ án tốt nghiệp của tôi: hệ thống chuyển bài viết thu thập được thành video nháp. Biên tập viên có thể lên kế hoạch, duyệt video và hẹn giờ đăng lên TikTok và YouTube.',
      bullets: [
        'Lọc bài trùng theo URL và mã băm nội dung, sau đó dùng embedding lưu bằng pgvector để chọn bài hợp chủ đề của từng kênh.',
        'Kết nối các dịch vụ FastAPI qua Kafka để xử lý tác vụ dựng và đăng video bất đồng bộ.',
        'Kết hợp mô hình ngôn ngữ, chuyển văn bản thành giọng nói, OCR và Remotion để viết kịch bản, tạo lời đọc và dựng video.',
        'Xây dựng giao diện React để duyệt nội dung và theo dõi tác vụ, tích hợp OAuth2 để đăng bài và đóng gói dịch vụ bằng Docker.',
      ],
    },
  },
  {
    kind: 'cinema',
    tone: 'cyan',
    cardTitle: 'CinePass',
    role: 'Solo Full-stack Developer',
    period: '11/2025 – 01/2026',
    liveUrl: 'https://cinema-phuoc.phuocsiucap.workers.dev/',
    repoUrl: CONTACT.github + '/cinema',
    stack: ['FastAPI', 'Node.js', 'Express', 'React', 'TypeScript', 'PostgreSQL', 'Docker'],
    en: {
      cardSubtitle: 'Cinema booking',
      detailTitle: 'CinePass · Movie ticket booking',
      summary: 'Moviegoers can browse showtimes, choose seats, book tickets and check in with a QR code.',
      bullets: [
        'Split accounts, cinema listings and reservations into separate services behind an API gateway.',
        'Used PostgreSQL transactions and row locks (SELECT … FOR UPDATE) to prevent two customers from booking the same seat.',
        'Built the first version with Redis seat locks and Socket.IO, then simplified it by moving seat holds into PostgreSQL.',
        'Generated and verified QR codes for ticket check-in.',
      ],
    },
    vi: {
      cardSubtitle: 'Đặt vé xem phim',
      detailTitle: 'CinePass · Đặt vé xem phim',
      summary: 'Người xem có thể tra cứu suất chiếu, chọn ghế, đặt vé và dùng mã QR để vào rạp.',
      bullets: [
        'Tách quản lý tài khoản, danh mục rạp và đặt vé thành các dịch vụ riêng sau một API gateway.',
        'Dùng giao dịch và khóa dòng PostgreSQL (SELECT … FOR UPDATE) để ngăn hai khách đặt cùng một ghế.',
        'Bản đầu dùng khóa ghế Redis và Socket.IO; sau đó tôi chuyển việc giữ ghế sang PostgreSQL để hệ thống gọn hơn.',
        'Tạo và xác minh mã QR khi soát vé tại rạp.',
      ],
    },
  },
  {
    kind: 'finance',
    tone: 'ice',
    cardTitle: 'Finance Core',
    role: 'Backend Developer',
    employer: '3Nest',
    period: TENURE,
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Prisma ORM', 'Swagger'],
    en: {
      cardSubtitle: 'Internal finance',
      detailTitle: 'Internal financial management platform',
      summary: 'At 3Nest, I built the backend for an internal platform that processes financial records.',
      bullets: [
        'Developed and maintained REST APIs in FastAPI and implemented financial business rules.',
        'Designed relational schemas and optimized SQL queries for consistent data and faster retrieval.',
        'Documented endpoints in Swagger for frontend integration and API testing.',
      ],
    },
    vi: {
      cardSubtitle: 'Tài chính nội bộ',
      detailTitle: 'Nền tảng quản lý tài chính nội bộ',
      summary: 'Tại 3Nest, tôi phát triển backend cho hệ thống xử lý dữ liệu tài chính nội bộ.',
      bullets: [
        'Xây dựng và duy trì REST API bằng FastAPI, triển khai các quy tắc nghiệp vụ tài chính.',
        'Thiết kế cơ sở dữ liệu quan hệ và tối ưu truy vấn SQL để đảm bảo dữ liệu nhất quán và tăng tốc độ truy xuất.',
        'Viết tài liệu Swagger để hỗ trợ tích hợp giao diện và kiểm thử API.',
      ],
    },
  },
]

export const SKILLS: { en: string; vi: string; tools: string; tone: AccentTone; Icon: LucideIcon }[] = [
  { en: 'Backend', vi: 'Backend', tools: 'Python, FastAPI, Node.js, NestJS, JavaScript, TypeScript, Java', tone: 'emerald', Icon: Code2 },
  { en: 'AI integration', vi: 'Tích hợp AI', tools: 'OpenAI API, pgvector, Archestra MCP Gateway, TTS, OCR, Remotion', tone: 'gold', Icon: Workflow },
  { en: 'Data & messaging', vi: 'Dữ liệu & hàng đợi', tools: 'PostgreSQL, SQL Server, MongoDB, MySQL, Redis, Kafka', tone: 'cyan', Icon: Database },
  { en: 'Frontend & real time', vi: 'Giao diện & thời gian thực', tools: 'React, TypeScript, Socket.IO', tone: 'teal', Icon: Layers },
  { en: 'Deployment', vi: 'Triển khai', tools: 'Linux, Alibaba Cloud, Docker, Git, GitLab, CI/CD', tone: 'ice', Icon: Server },
]

export const PROFILE = {
  en: {
    tabs: { architecture: 'System flow', logic: 'Sample code', preview: 'Demo' },
    school: 'Hanoi University of Industry',
    degree: 'Information Technology',
    languages: 'English (reads documentation), Korean (TOPIK 2)',
    awardLabel: '2025 – 2026',
    award: 'University Student Scientific Research Competition',
    awardDetail: 'Deep reinforcement learning for energy efficiency in RSMA networks.',
    certificate: 'Samsung Innovation Campus · 08/2025',
    work: 'I built financial APIs with FastAPI and worked across the NestJS backend and React dashboards for HotelSonar.',
    internal: 'Internal project at 3Nest',
    visit: 'Visit website',
    present: 'Present',
  },
  vi: {
    tabs: { architecture: 'Sơ đồ', logic: 'Mã minh họa', preview: 'Mô phỏng' },
    school: 'Trường Đại học Công nghiệp Hà Nội',
    degree: 'Công nghệ thông tin',
    languages: 'Tiếng Anh (đọc hiểu tài liệu), tiếng Hàn (TOPIK 2)',
    awardLabel: '2025 – 2026',
    award: 'Nghiên cứu khoa học sinh viên cấp trường',
    awardDetail: 'Ứng dụng học tăng cường sâu để nâng cao hiệu quả năng lượng trong mạng RSMA.',
    certificate: 'Samsung Innovation Campus · 08/2025',
    work: 'Tôi phát triển API tài chính bằng FastAPI và phụ trách cả backend NestJS lẫn giao diện quản trị React cho HotelSonar.',
    internal: 'Dự án nội bộ tại 3Nest',
    visit: 'Mở trang web',
    present: 'Hiện tại',
  },
}
