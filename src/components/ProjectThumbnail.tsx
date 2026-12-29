export type ProjectKind = 'finance' | 'mice' | 'cinema' | 'ai'

export function ProjectThumbnail({ kind }: { kind: ProjectKind }) {
  if (kind === 'finance') {
    return (
      <div className="project-thumb project-thumb--finance" aria-hidden="true">
        <div className="device-tablet">
          <div className="device-tablet-screen">
            <div className="tablet-sidebar">
              <span className="tablet-brand-dot" />
              <i />
              <i />
              <i />
              <i />
            </div>

            <div className="tablet-main">
              <div className="tablet-top-row">
                <div className="tablet-kpi">
                  <small>LEDGER API</small>
                  <strong>Finance</strong>
                </div>

                <div className="tablet-donut-wrap">
                  <div className="tablet-donut" />
                  <div className="tablet-donut-meta">
                    <span />
                    <i />
                  </div>
                </div>
              </div>

              <div className="tablet-grid">
                <div className="tablet-card">
                  <span className="tablet-card-label" />
                  <div className="tablet-bars">
                    <i style={{ height: '42%' }} />
                    <i style={{ height: '68%' }} />
                    <i style={{ height: '54%' }} />
                    <i style={{ height: '86%' }} />
                    <i style={{ height: '62%' }} />
                    <i style={{ height: '94%' }} />
                    <i style={{ height: '74%' }} />
                  </div>
                </div>

                <div className="tablet-card tablet-card--rows">
                  <span className="tablet-card-label" />
                  <div className="tablet-stat-line">
                    <b>REST</b>
                    <small>FASTAPI</small>
                  </div>
                  <div className="tablet-mini-rows">
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (kind === 'mice') {
    return (
      <div className="project-thumb project-thumb--mice" aria-hidden="true">
        <div className="device-browser">
          <div className="device-browser-notch" />
          <div className="browser-canvas">
            <div className="browser-nav">
              <span className="browser-logo">
                Hotel<i>Sonar</i>
              </span>
              <div className="browser-links">
                <span />
                <span />
              </div>
              <b className="browser-cta-dot" />
            </div>

            <div className="browser-body">
              <div className="browser-copy">
                <strong>
                  Find
                  <br />
                  new
                  <br />
                  clients.
                </strong>
                <span className="browser-subline" />
              </div>

              <div className="browser-sculpture">
                <span className="orb orb--lg" />
                <span className="orb orb--md" />
                <span className="orb orb--sm" />
              </div>
            </div>

            <div className="browser-footer">
              <span />
              <i />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (kind === 'ai') {
    return (
      <div className="project-thumb project-thumb--ai" aria-hidden="true">
        <div className="device-shot">
          <div className="device-shot-bar">
            <span className="device-shot-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="device-shot-pill">SOCIALHUB</span>
          </div>
          <div className="device-shot-viewport">
            <img src="/projects/social/editor.webp" alt="" loading="lazy" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="project-thumb project-thumb--cinema" aria-hidden="true">
      <div className="device-shot">
        <div className="device-shot-bar">
          <span className="device-shot-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="device-shot-pill">CINEPASS</span>
        </div>
        <div className="device-shot-viewport">
          <img
            src="/projects/cinema/home.webp"
            alt=""
            loading="lazy"
          />
        </div>
      </div>
    </div>
  )
}
