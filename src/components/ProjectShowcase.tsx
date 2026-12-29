import {
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  FileCheck2,
  Images,
  Layers,
  Lock,
  Play,
  RefreshCw,
  Server,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import type { Locale } from '../data/portfolioData'
import type { ProjectKind } from './ProjectThumbnail'

interface DiagramProps {
  kind: ProjectKind
  locale: Locale
  tabsLabel: {
    architecture: string
    logic: string
    preview: string
  }
}

const INITIAL_TAKEN = new Set([2, 3, 10, 11, 18])
const DEMO_TTL_SECONDS = 30

const SEAT_ROWS = ['A', 'B', 'C', 'D']
const SEAT_COLS = 7

interface ProjectShot {
  src: string
  labelEn: string
  labelVi: string
  captionEn: string
  captionVi: string
}

const CINEMA_SHOTS: ProjectShot[] = [
  {
    src: '/projects/cinema/home.webp',
    labelEn: 'Customer Homepage',
    labelVi: 'Trang chủ Khách hàng',
    captionEn: 'Customers can search films and browse the current catalogue.',
    captionVi: 'Khách hàng tìm phim và xem danh mục đang chiếu.',
  },
  {
    src: '/projects/cinema/booking.webp',
    labelEn: 'Seat Booking Map',
    labelVi: 'Chọn ghế & Đặt vé',
    captionEn: 'Seat types, prices and booked seats for one showtime.',
    captionVi: 'Loại ghế, giá vé và ghế đã đặt của một suất chiếu.',
  },
  {
    src: '/projects/cinema/admin.webp',
    labelEn: 'Admin Dashboard',
    labelVi: 'Dashboard Quản trị',
    captionEn: 'Revenue, ticket counts, top films and recent bookings, loaded with a single PostgreSQL CTE query.',
    captionVi: 'Doanh thu, số vé, phim bán chạy và đơn mới nhất, lấy bằng một truy vấn CTE trong PostgreSQL.',
  },
]

const SOCIAL_SHOTS: ProjectShot[] = [
  {
    src: '/projects/social/editor.webp',
    labelEn: 'Video Editor',
    labelVi: 'Biên tập video',
    captionEn: 'An AI-written draft: ten scenes, a 9:16 preview and a subtitle timeline ready for review.',
    captionVi: 'Bản nháp do AI viết: mười cảnh, khung xem trước 9:16 và timeline phụ đề để biên tập viên duyệt.',
  },
  {
    src: '/projects/social/planning.webp',
    labelEn: 'Auto Planning',
    labelVi: 'Tự động lên kế hoạch',
    captionEn: 'One planning run: 50 collected articles, 11 above the similarity threshold, 7 video workflows created.',
    captionVi: 'Một lần lên kế hoạch: 50 bài thu thập, 11 bài vượt ngưỡng tương đồng, tạo 7 quy trình video.',
  },
  {
    src: '/projects/social/analytics.webp',
    labelEn: 'Post Analytics',
    labelVi: 'Thống kê bài đăng',
    captionEn: 'Views, likes and top hashtags of the posts on a connected TikTok channel.',
    captionVi: 'Lượt xem, lượt thích và hashtag nổi bật của các bài trên kênh TikTok đã kết nối.',
  },
]

const PROJECT_SHOTS: Partial<Record<ProjectKind, ProjectShot[]>> = {
  cinema: CINEMA_SHOTS,
  ai: SOCIAL_SHOTS,
}

type MiceRole = 'ADMIN' | 'MANAGER' | 'VIEWER'

function indexToSeatCode(index: number): string {
  const row = SEAT_ROWS[Math.floor(index / SEAT_COLS)]
  const col = (index % SEAT_COLS) + 1
  return `${row}${col}`
}

export function ProjectShowcase({ kind, locale, tabsLabel }: DiagramProps) {
  const shots = PROJECT_SHOTS[kind]
  const [tab, setTab] = useState<'architecture' | 'logic' | 'preview' | 'gallery'>(
    shots ? 'gallery' : 'architecture'
  )
  const [shotIndex, setShotIndex] = useState(0)

  // Finance workflow state
  const [financeStage, setFinanceStage] = useState<number>(2)

  // MICE RBAC sandbox state
  const [miceRole, setMiceRole] = useState<MiceRole>('ADMIN')

  // Cinema Seat Lock sandbox state
  const [holds, setHolds] = useState<Record<number, number>>({})
  const [log, setLog] = useState('SELECT … FROM showtimes … FOR UPDATE')
  const [conflict, setConflict] = useState<string | null>(null)

  useEffect(() => {
    const expiry = Math.min(...Object.values(holds))
    if (!Number.isFinite(expiry)) return
    const timer = window.setTimeout(() => {
      const now = Date.now()
      setHolds(current => Object.fromEntries(
        Object.entries(current).filter(([, expires]) => expires > now)
      ))
      setConflict(null)
      setLog('PENDING → CANCELLED (expired)')
    }, Math.max(0, expiry - Date.now()))
    return () => window.clearTimeout(timer)
  }, [holds])

  // AI Pipeline sandbox state
  const [pipelineStage, setPipelineStage] = useState<number>(2)

  const renderGallery = () => {
    if (!shots || tab !== 'gallery') return null
    const shot = shots[shotIndex]
    return (
      <div className="shot-gallery">
        <div className="shot-tabs" role="tablist">
          {shots.map((item, index) => (
            <button
              key={item.src}
              type="button"
              role="tab"
              aria-selected={shotIndex === index}
              className={`shot-tab ${shotIndex === index ? 'active' : ''}`}
              onClick={() => setShotIndex(index)}
            >
              {locale === 'en' ? item.labelEn : item.labelVi}
            </button>
          ))}
        </div>

        <div className="shot-frame">
          <img className="shot-img" src={shot.src} alt={locale === 'en' ? shot.labelEn : shot.labelVi} />
        </div>

        <p className="shot-caption">{locale === 'en' ? shot.captionEn : shot.captionVi}</p>
      </div>
    )
  }

  const renderToolbar = (filename: string) => (
    <div className="arch-toolbar">
      <div className="arch-window-meta">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="arch-filename">{filename}</span>
      </div>

      <div className="arch-tabs" role="tablist">
        {shots && (
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'gallery'}
            className={tab === 'gallery' ? 'active' : ''}
            onClick={() => setTab('gallery')}
          >
            <Images size={12} />
            {locale === 'en' ? 'UI Screens' : 'Giao diện'}
          </button>
        )}
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'architecture'}
          className={tab === 'architecture' ? 'active' : ''}
          onClick={() => setTab('architecture')}
        >
          <Layers size={12} />
          {tabsLabel.architecture}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'logic'}
          className={tab === 'logic' ? 'active' : ''}
          onClick={() => setTab('logic')}
        >
          <Code2 size={12} />
          {tabsLabel.logic}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'preview'}
          className={tab === 'preview' ? 'active' : ''}
          onClick={() => setTab('preview')}
        >
          <Play size={12} />
          {tabsLabel.preview}
        </button>
      </div>
    </div>
  )

  if (kind === 'finance') {
    const financeSteps =
      locale === 'en'
        ? [
            {
              icon: FileCheck2,
              badge: 'FastAPI · Swagger',
              title: 'Typed REST Contract & Payload Validation',
              desc: 'Validates financial requests via Pydantic schemas with live OpenAPI docs.',
            },
            {
              icon: Workflow,
              badge: 'Domain Logic',
              title: 'Financial Processing & Business Rules',
              desc: 'Executes internal calculation, reconciliation, and approval workflows.',
            },
            {
              icon: Database,
              badge: 'Prisma · PostgreSQL',
              title: 'Relational Schema & SQL Optimization',
              desc: 'Persists ledger entries inside ACID transactions with indexed queries.',
            },
          ]
        : [
            {
              icon: FileCheck2,
              badge: 'FastAPI · Swagger',
              title: 'Chuẩn hóa REST API & Kiểm tra Dữ liệu',
              desc: 'Kiểm tra dữ liệu đầu vào qua Pydantic và duy trì tài liệu Swagger cho Frontend.',
            },
            {
              icon: Workflow,
              badge: 'Domain Logic',
              title: 'Xử lý Nghiệp vụ Tài chính Nội bộ',
              desc: 'Thực thi các luồng tính toán, đối soát và xử lý dữ liệu quản trị tài chính.',
            },
            {
              icon: Database,
              badge: 'Prisma · PostgreSQL',
              title: 'Lược đồ Quan hệ & Tối ưu Truy vấn SQL',
              desc: 'Đảm bảo tính nhất quán dữ liệu bằng giao dịch ACID và tối ưu chỉ mục truy xuất.',
            },
          ]

    const financeSimStages = [
      {
        name: locale === 'en' ? '1. Pydantic Schema Check' : '1. Kiểm tra Schema Pydantic',
        detail: 'POST /api/v1/finance/entries · Validated',
      },
      {
        name: locale === 'en' ? '2. Financial Rule Engine' : '2. Thực thi Nghiệp vụ Tài chính',
        detail: 'Balance & department allocation verified',
      },
      {
        name: locale === 'en' ? '3. PostgreSQL ACID Commit' : '3. Ghi nhận Giao dịch PostgreSQL',
        detail: 'Prisma transaction committed',
      },
      {
        name: locale === 'en' ? '4. Swagger Typed Response' : '4. Phản hồi Chuẩn OpenAPI',
        detail: '200 OK · JSON payload synced to UI',
      },
    ]

    return (
      <div className="arch-panel">
        {renderToolbar('finance-ledger-api.arch')}

        {tab === 'architecture' && (
          <div className="arch-flow-list">
            {financeSteps.map((step, index) => {
              const Icon = step.icon
              return (
                <div className="arch-node-wrap" key={step.title}>
                  <div className="arch-node">
                    <div className="arch-node-icon">
                      <Icon size={16} />
                    </div>
                    <div className="arch-node-content">
                      <div className="arch-node-top">
                        <strong>{step.title}</strong>
                        <span className="arch-proto-pill">{step.badge}</span>
                      </div>
                      <p>{step.desc}</p>
                    </div>
                  </div>
                  {index < financeSteps.length - 1 && (
                    <div className="arch-connector" aria-hidden="true">
                      <span className="arch-connector-line" />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}

        {tab === 'logic' && (
          <div className="code-showcase">
            <div className="code-header">
              <span>finance_router.py · FastAPI + Prisma + PostgreSQL</span>
              <span className="code-lang">Python</span>
            </div>
            <pre className="code-pre">
              <code>
{`@router.post("/entries", response_model=LedgerEntryOut)
async def create_entry(payload: LedgerEntryIn):
    # 1. Enforce internal financial business rules
    allocation = domain.compute_allocation(payload)

    # 2. Persist atomically in PostgreSQL via Prisma
    async with prisma.tx() as tx:
        entry = await tx.ledgerentry.create(
            data={**allocation, "status": "POSTED"}
        )
        await tx.departmentbudget.update_totals(entry)
    return entry`}
              </code>
            </pre>
          </div>
        )}

        {tab === 'preview' && (
          <div className="sim-panel">
            <div className="sim-header">
              <div>
                <span className="sim-kicker">
                  <FileCheck2 size={12} />{' '}
                  {locale === 'en' ? 'FastAPI Request Trace' : 'Luồng Xử lý Request FastAPI'}
                </span>
                <h5>
                  {locale === 'en'
                    ? 'Financial Data Processing Pipeline'
                    : 'Mô phỏng Quy trình Nghiệp vụ Tài chính'}
                </h5>
              </div>
              <button
                type="button"
                className="sim-action-btn"
                onClick={() => setFinanceStage(prev => (prev + 1) % 4)}
              >
                <RefreshCw size={12} />
                {locale === 'en' ? 'Next Step' : 'Chuyển bước'}
              </button>
            </div>

            <div className="sim-stages">
              {financeSimStages.map((s, idx) => {
                const state =
                  idx < financeStage ? 'done' : idx === financeStage ? 'active' : 'idle'
                return (
                  <div className={`sim-stage-row ${state}`} key={s.name}>
                    <span className="sim-stage-indicator">
                      {state === 'done' ? <CheckCircle2 size={14} /> : idx + 1}
                    </span>
                    <div className="sim-stage-text">
                      <strong>{s.name}</strong>
                      <small>{s.detail}</small>
                    </div>
                    <span className="sim-stage-tag">
                      {state === 'done' ? 'OK' : state === 'active' ? 'ACTIVE' : 'PENDING'}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    )
  }

  if (kind === 'mice') {
    const miceSteps =
      locale === 'en'
        ? [
            {
              icon: ShieldCheck,
              badge: 'NestJS · RBAC',
              title: 'Role-Based Access Control Guards',
              desc: 'Enforces granular module permissions across internal MICE operations.',
            },
            {
              icon: Workflow,
              badge: 'Automation',
              title: 'Automated Data Collection & Processing',
              desc: 'Python tools collect and process customer data for AI-assisted research.',
            },
            {
              icon: Database,
              badge: 'Prisma · React',
              title: 'PostgreSQL Persistence & Admin Dashboard',
              desc: 'Manages relational schemas and powers React + TypeScript dashboards.',
            },
          ]
        : [
            {
              icon: ShieldCheck,
              badge: 'NestJS · RBAC',
              title: 'Phân quyền Theo Vai trò (RBAC Guards)',
              desc: 'Kiểm soát chặt quyền truy cập trên từng module nghiệp vụ MICE nội bộ.',
            },
            {
              icon: Workflow,
              badge: 'Automation',
              title: 'Thu thập & Tự động hóa Xử lý Dữ liệu',
              desc: 'Công cụ Python thu thập và xử lý dữ liệu khách hàng để hỗ trợ phân tích bằng AI.',
            },
            {
              icon: Database,
              badge: 'Prisma · React',
              title: 'Cơ sở Dữ liệu Quan hệ & Dashboard Quản trị',
              desc: 'Quản lý quan hệ dữ liệu Prisma/PostgreSQL tích hợp giao diện React + TypeScript.',
            },
          ]

    const miceEndpoints = [
      {
        method: 'GET',
        path: '/api/mice/events',
        allowed: ['ADMIN', 'MANAGER', 'VIEWER'] as MiceRole[],
      },
      {
        method: 'POST',
        path: '/api/mice/sync',
        allowed: ['ADMIN', 'MANAGER'] as MiceRole[],
      },
      {
        method: 'PATCH',
        path: '/api/mice/roles',
        allowed: ['ADMIN'] as MiceRole[],
      },
    ]

    return (
      <div className="arch-panel">
        {renderToolbar('hotelsonar-rbac.arch')}

        {tab === 'architecture' && (
          <div className="arch-flow-list">
            {miceSteps.map((step, index) => {
              const Icon = step.icon
              return (
                <div className="arch-node-wrap" key={step.title}>
                  <div className="arch-node">
                    <div className="arch-node-icon">
                      <Icon size={16} />
                    </div>
                    <div className="arch-node-content">
                      <div className="arch-node-top">
                        <strong>{step.title}</strong>
                        <span className="arch-proto-pill">{step.badge}</span>
                      </div>
                      <p>{step.desc}</p>
                    </div>
                  </div>
                  {index < miceSteps.length - 1 && (
                    <div className="arch-connector" aria-hidden="true">
                      <span className="arch-connector-line" />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}

        {tab === 'logic' && (
          <div className="code-showcase">
            <div className="code-header">
              <span>mice.controller.ts · NestJS + RBAC + Prisma</span>
              <span className="code-lang">TypeScript</span>
            </div>
            <pre className="code-pre">
              <code>
{`@Controller('mice/workflows')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MiceWorkflowController {
  @Post('collect')
  @Roles(Role.ADMIN, Role.MANAGER)
  async triggerCollection(@Body() dto: SyncMiceDto) {
    // Automated MICE data collection & normalization
    return this.workflowService.collectAndPersist(dto);
  }
}`}
              </code>
            </pre>
          </div>
        )}

        {tab === 'preview' && (
          <div className="sim-panel">
            <div className="sim-header">
              <div>
                <span className="sim-kicker">
                  <ShieldCheck size={12} />{' '}
                  {locale === 'en'
                    ? 'Select a role to test NestJS RolesGuard'
                    : 'Chọn vai trò để kiểm tra phân quyền RBAC'}
                </span>
                <h5>
                  {locale === 'en'
                    ? 'Module RBAC Policy Matrix'
                    : 'Mô phỏng Phân quyền Module MICE'}
                </h5>
              </div>

              <div className="rbac-role-pills">
                {(['ADMIN', 'MANAGER', 'VIEWER'] as MiceRole[]).map(r => (
                  <button
                    key={r}
                    type="button"
                    className={`rbac-pill ${miceRole === r ? 'active' : ''}`}
                    onClick={() => setMiceRole(r)}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="sim-stages">
              {miceEndpoints.map(ep => {
                const isAllowed = ep.allowed.includes(miceRole)
                return (
                  <div
                    className={`sim-stage-row ${isAllowed ? 'active' : 'denied'}`}
                    key={ep.path}
                  >
                    <span className="sim-stage-indicator">{ep.method}</span>
                    <div className="sim-stage-text">
                      <strong>{ep.path}</strong>
                      <small>
                        {locale === 'en' ? 'Roles:' : 'Quyền:'} {ep.allowed.join(', ')}
                      </small>
                    </div>
                    <span className={`sim-stage-tag ${isAllowed ? '' : 'is-denied'}`}>
                      {isAllowed ? '200 OK' : '403 FORBIDDEN'}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    )
  }

  const toggleSeat = (idx: number) => {
    const code = indexToSeatCode(idx)
    if (INITIAL_TAKEN.has(idx)) {
      setConflict(code)
      setLog(code + ' CONFIRMED → ROLLBACK · 409')
      return
    }
    setConflict(null)
    if (holds[idx] > Date.now()) {
      const next = { ...holds }
      delete next[idx]
      setHolds(next)
      setLog(code + ' PENDING → CANCELLED')
    } else {
      setHolds({ ...holds, [idx]: Date.now() + DEMO_TTL_SECONDS * 1000 })
      setLog('INSERT ' + code + ' PENDING → COMMIT · 201')
    }
  }

  const simulateRaceCondition = () => {
    const held = Object.keys(holds).find(key => holds[Number(key)] > Date.now())
    if (held === undefined) toggleSeat(0)
    const code = indexToSeatCode(Number(held ?? 0))
    setConflict(code)
    setLog('Request B: FOR UPDATE → ' + code + ' taken → ROLLBACK · 409')
  }

  if (kind === 'ai') {
    const steps =
      locale === 'en'
        ? [
            {
              icon: Database,
              badge: 'SHA-256 · pgvector',
              title: 'Collect and match articles',
              desc: 'Skips repeated articles, then compares embeddings with each channel’s topics.',
            },
            {
              icon: Workflow,
              badge: 'Apache Kafka',
              title: 'Queue background jobs',
              desc: 'Kafka keeps slow video work out of the API request path.',
            },
            {
              icon: Cpu,
              badge: 'LLM · TTS · Remotion',
              title: 'Produce the video',
              desc: 'Workers write the script, create the voiceover and render an MP4 on the server.',
            },
            {
              icon: Share2,
              badge: 'OAuth2',
              title: 'Schedule and publish',
              desc: 'Refreshes access tokens and sends approved videos to TikTok and YouTube.',
            },
          ]
        : [
            {
              icon: Database,
              badge: 'SHA-256 · pgvector',
              title: 'Thu thập và chọn bài viết',
              desc: 'Bỏ qua bài trùng, sau đó so sánh embedding với chủ đề của từng kênh.',
            },
            {
              icon: Workflow,
              badge: 'Apache Kafka',
              title: 'Đưa tác vụ vào hàng đợi',
              desc: 'Kafka tách việc dựng video tốn thời gian khỏi luồng xử lý của API.',
            },
            {
              icon: Cpu,
              badge: 'LLM · TTS · Remotion',
              title: 'Dựng video',
              desc: 'Các worker viết kịch bản, tạo giọng đọc và dựng video MP4 trên máy chủ.',
            },
            {
              icon: Share2,
              badge: 'OAuth2',
              title: 'Hẹn giờ và đăng video',
              desc: 'Làm mới token truy cập và gửi video đã duyệt lên TikTok và YouTube.',
            },
          ]

    const demoStages = [
      {
        name: locale === 'en' ? '1. Match channel topics' : '1. Chọn bài hợp chủ đề',
        detail: 'cosine similarity ≥ 0.62',
      },
      {
        name: locale === 'en' ? '2. Kafka Event Dispatched' : '2. Đẩy sự kiện Kafka',
        detail: 'topic: generate-video.render.requested',
      },
      {
        name: locale === 'en' ? '3. Remotion MP4 Synthesis' : '3. Dựng MP4 qua Remotion',
        detail: 'LLM script + TTS audio + OCR captions',
      },
      {
        name: locale === 'en' ? '4. OAuth2 Scheduled Publish' : '4. Đăng tải OAuth2',
        detail: 'TikTok · YouTube',
      },
    ]

    return (
      <div className="arch-panel">
        {renderToolbar('ai-content-pipeline.arch')}

        {renderGallery()}

        {tab === 'architecture' && (
          <div className="arch-flow-list">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div className="arch-node-wrap" key={step.title}>
                  <div className="arch-node">
                    <div className="arch-node-icon">
                      <Icon size={16} />
                    </div>
                    <div className="arch-node-content">
                      <div className="arch-node-top">
                        <strong>{step.title}</strong>
                        <span className="arch-proto-pill">{step.badge}</span>
                      </div>
                      <p>{step.desc}</p>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="arch-connector" aria-hidden="true">
                      <span className="arch-connector-line" />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}

        {tab === 'logic' && (
          <div className="code-showcase">
            <div className="code-header">
              <span>pipeline_orchestrator.py · FastAPI + Kafka</span>
              <span className="code-lang">Python</span>
            </div>
            <pre className="code-pre">
              <code>
{`# 1. Skip articles already collected (same URL or hash)
if find_duplicate(db, url=doc.url, content_hash=doc.hash):
    return

# 2. Compare the article with the channel's topics
score = max(
    cosine_similarity(doc.embedding, topic.embedding)
    for topic in strategy.topics
)

# 3. Hand slow video work to a Kafka worker
if score >= strategy.min_similarity:
    publish("generate-video.script.requested", event)`}
              </code>
            </pre>
          </div>
        )}

        {tab === 'preview' && (
          <div className="sim-panel">
            <div className="sim-header">
              <div>
                <span className="sim-kicker">
                  <Sparkles size={12} />{' '}
                  {locale === 'en' ? 'Kafka Worker Telemetry' : 'Giám sát Tiến trình Kafka'}
                </span>
                <h5>
                  {locale === 'en'
                    ? 'Async Content Lifecycle Simulator'
                    : 'Mô phỏng Luồng Xử lý Bất đồng bộ'}
                </h5>
              </div>
              <button
                type="button"
                className="sim-action-btn"
                onClick={() => setPipelineStage(prev => (prev + 1) % 4)}
              >
                <RefreshCw size={12} />
                {locale === 'en' ? 'Step Pipeline' : 'Chuyển bước'}
              </button>
            </div>

            <div className="sim-stages">
              {demoStages.map((s, idx) => {
                const state =
                  idx < pipelineStage ? 'done' : idx === pipelineStage ? 'active' : 'idle'
                return (
                  <div className={`sim-stage-row ${state}`} key={s.name}>
                    <span className="sim-stage-indicator">
                      {state === 'done' ? <CheckCircle2 size={14} /> : idx + 1}
                    </span>
                    <div className="sim-stage-text">
                      <strong>{s.name}</strong>
                      <small>{s.detail}</small>
                    </div>
                    <span className="sim-stage-tag">
                      {state === 'done' ? 'OK' : state === 'active' ? 'RUNNING' : 'QUEUED'}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    )
  }

  // KIND === 'cinema'
  const cinemaSteps = [
    {
      icon: Server, badge: 'FastAPI · Express',
      title: locale === 'en' ? 'Browse showtimes' : 'Chọn suất chiếu',
      desc: locale === 'en' ? 'An API gateway routes requests to the account, cinema and booking services.' : 'API gateway chuyển yêu cầu đến dịch vụ tài khoản, rạp chiếu và đặt vé.',
    },
    {
      icon: Lock, badge: 'FOR UPDATE',
      title: locale === 'en' ? 'Lock the showtime' : 'Khóa suất chiếu',
      desc: locale === 'en' ? 'A row lock makes simultaneous bookings for one showtime run in turn.' : 'Khóa dòng buộc các lượt đặt đồng thời của cùng một suất chiếu xử lý lần lượt.',
    },
    {
      icon: Database, badge: 'PostgreSQL',
      title: locale === 'en' ? 'Check and hold seats' : 'Kiểm tra và giữ ghế',
      desc: locale === 'en' ? 'Taken seats return 409. Unpaid bookings expire after 15 minutes.' : 'Ghế đã có người đặt trả về mã 409. Đơn chưa thanh toán hết hạn sau 15 phút.',
    },
    {
      icon: CheckCircle2, badge: 'QR',
      title: locale === 'en' ? 'Confirm the booking' : 'Xác nhận đặt vé',
      desc: locale === 'en' ? 'Payment confirms the booking and creates a QR code for each seat.' : 'Thanh toán xong, hệ thống xác nhận đơn và tạo mã QR cho từng ghế.',
    },
  ]

  return (
    <div className="arch-panel">
      {renderToolbar('seat-reservation.arch')}

      {renderGallery()}

      {tab === 'architecture' && (
        <div className="arch-flow-list">
          {cinemaSteps.map((step, index) => {
            const Icon = step.icon
            return (
              <div className="arch-node-wrap" key={step.title}>
                <div className="arch-node">
                  <div className="arch-node-icon">
                    <Icon size={16} />
                  </div>
                  <div className="arch-node-content">
                    <div className="arch-node-top">
                      <strong>{step.title}</strong>
                      <span className="arch-proto-pill">{step.badge}</span>
                    </div>
                    <p>{step.desc}</p>
                  </div>
                </div>
                {index < cinemaSteps.length - 1 && (
                  <div className="arch-connector" aria-hidden="true">
                    <span className="arch-connector-line" />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {tab === 'logic' && (
        <div className="code-showcase">
          <div className="code-header">
            <span>booking.controller.js · Express + PostgreSQL</span>
            <span className="code-lang">JavaScript</span>
          </div>
          <pre className="code-pre">
            <code>
{`await client.query('BEGIN')

// Bookings for the same showtime wait here, one at a time.
await client.query(
  'SELECT id FROM showtimes WHERE id = $1 FOR UPDATE',
  [showtimeId]
)

if (await hasActiveBooking(client, showtimeId, seatIds)) {
  await client.query('ROLLBACK')
  return res.sendStatus(409)
}

await insertBooking(client, { showtimeId, seatIds, userId })
await client.query('COMMIT')`}
            </code>
          </pre>
        </div>
      )}

      {tab === 'preview' && (
        <div className="sim-panel">
          <div className="sim-header">
            <div>
              <span className="sim-kicker">
                <Lock size={12} />{' '}
                {locale === 'en'
                  ? 'Select a seat to hold it. Holds last 30 seconds in this demo.'
                  : 'Chọn ghế để giữ chỗ. Bản mô phỏng giữ ghế trong 30 giây.'}
              </span>
              <h5>
                {locale === 'en'
                  ? 'Screen 04 · Seat Lock Sandbox'
                  : 'Phòng chiếu 04 · Sơ đồ Khóa Ghế'}
              </h5>
            </div>
            <button type="button" className="sim-action-btn" onClick={simulateRaceCondition}>
              <ShieldAlert size={12} />
              {locale === 'en' ? 'Test Race Condition' : 'Thử xung đột'}
            </button>
          </div>

          <div className="cinema-sandbox">
            <div className="cinema-screen-arc">
              {locale === 'en' ? 'AUDITORIUM 04 · SCREEN' : 'PHÒNG CHIẾU 04 · MÀN HÌNH'}
            </div>

            <div className="cinema-seat-matrix">
              {Array.from({ length: 28 }, (_, i) => {
                const code = indexToSeatCode(i)
                const isTaken = INITIAL_TAKEN.has(i)
                const isHeld = holds[i] > Date.now()
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => toggleSeat(i)}
                    className={`seat-btn ${isTaken ? 'taken' : isHeld ? 'held' : 'free'}`}
                    title={`Seat ${code}`}
                  >
                    {code}
                  </button>
                )
              })}
            </div>

            <div className="cinema-legend-row">
              <span>
                <i className="dot-free" /> {locale === 'en' ? 'Available' : 'Trống'}
              </span>
              <span>
                <i className="dot-held" />{' '}
                {locale === 'en'
                  ? `Held (${Object.keys(holds).length})`
                  : `Đang giữ (${Object.keys(holds).length})`}
              </span>
              <span>
                <i className="dot-taken" /> {locale === 'en' ? 'Booked' : 'Đã đặt'}
              </span>
            </div>

            {conflict && (
              <div className="cinema-conflict-banner" role="status">
                {locale === 'en' ? '409 · Seat ' + conflict + ' was unavailable.' : '409 · Ghế ' + conflict + ' đã có người chọn.'}
              </div>
            )}

            <div className="redis-log-bar">
              <span className="redis-prompt">log&gt;</span>
              <code>{log}</code>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
