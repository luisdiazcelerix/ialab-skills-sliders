import './Slide.css'
import Dissection from './Dissection.jsx'
import PromptDissection from './PromptDissection.jsx'
import { CycleDiagram } from './CycleDiagram.jsx'

export default function Slide({ slide, figureStart = 0 }) {
  const {
    presentation,
    section,
    accent,
    logo: Logo,
    number,
    title,
    subtitle,
    author,
    date,
    kind,
    sectionOpener = false,
    children,
    body,
    bodySource,
    quote,
    figures = [],
    outline,
    dissection,
    promptDissection,
    cycle,
    table,
    split,
    stackedPrompt,
  } = slide

  if (kind === 'cover') {
    return (
      <section className="slide slide--cover" style={{ '--accent': accent }}>
        {Logo && (
          <span className="cover__logo">
            <Logo />
          </span>
        )}
        <div className="cover__body">
          <h1 className="cover__title">{presentation}</h1>
          {subtitle && <p className="cover__subtitle">{subtitle}</p>}
        </div>
        {(author || date) && (
          <div className="cover__meta">
            {author && <span>{author}</span>}
            {author && date && <span className="cover__dot">·</span>}
            {date && <span>{date}</span>}
          </div>
        )}
      </section>
    )
  }

  const heading = sectionOpener ? section : title

  return (
    <section className="slide" style={{ '--accent': accent }}>
      <header className="slide__head">
        <span className="slide__crumb">
          {presentation} — {section}
        </span>
        {Logo && (
          <span className="slide__logo">
            <Logo size={26} />
          </span>
        )}
      </header>

      <div className="slide__body">
        {heading && (
          <h1 className={`slide__title${sectionOpener ? ' slide__title--opener' : ''}`}>
            {sectionOpener && Logo && (
              <span className="slide__title-icon">
                <Logo />
              </span>
            )}
            {heading}
          </h1>
        )}
        {children}
        {body && (
          <p className="slide__body-text">
            {body}
            {bodySource && (
              <> (<a className="figure__source" href={bodySource.href} target="_blank" rel="noopener noreferrer">
                {bodySource.label}
              </a>)</>
            )}
          </p>
        )}

        {quote && (
          <div className="slide__quote">
            <span className="slide__quote-label">Prompt</span>
            <p className="slide__quote-text">{quote}</p>
          </div>
        )}

        {outline && (
          <ol className="outline">
            {outline.map((item) => (
              <li className="outline__item" key={item.n}>
                <span className="outline__row">
                  <span className="outline__n">{item.n}</span>
                  <span className="outline__label">{item.label}</span>
                </span>
                {item.children && (
                  <ol className="outline outline--sub">
                    {item.children.map((sub) => (
                      <li className="outline__item" key={sub.n}>
                        <span className="outline__row">
                          <span className="outline__n outline__n--sub">{sub.n}</span>
                          <span className="outline__label outline__label--sub">{sub.label}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                )}
              </li>
            ))}
          </ol>
        )}

        {dissection && <Dissection data={dissection} />}
        {promptDissection && <PromptDissection data={promptDissection} />}

        {table && (
          <table className="inbox-table">
            <thead>
              <tr>
                <th>Estado</th>
                <th>Fecha</th>
                <th>Asunto</th>
                <th>Resumen</th>
                <th>Importancia</th>
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, i) => (
                <tr key={i}>
                  <td className="inbox-table__estado">{row.estado ? '✓ Leído' : '● No leído'}</td>
                  <td className="inbox-table__fecha">{row.fecha}</td>
                  <td className="inbox-table__asunto">{row.asunto}</td>
                  <td className="inbox-table__resumen">{row.resumen}</td>
                  <td>
                    <span className={`inbox-badge inbox-badge--${row.importancia === 'Importante' ? 'high' : row.importancia === 'Moderado' ? 'mid' : 'low'}`}>
                      {row.importancia}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {cycle && (
          <figure className="figure figure--cycle">
            <CycleDiagram accent={accent} />
            <figcaption className="figure__caption">
              <strong>Fig. {figureStart + 1}.</strong> {cycle.caption}
            </figcaption>
          </figure>
        )}

        {split && (
          <div className="split">
            <div className="split__left">
              <pre className="pdissect__code">{split.prompt}</pre>
            </div>
            <div className="split__right">
              <figure className="figure">
                <div className="figure__frame">
                  <img src={split.figure.src} alt={split.figure.caption} />
                </div>
                <figcaption className="figure__caption">
                  <strong>Fig. {figureStart + 1}.</strong> {split.figure.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        )}

        {stackedPrompt && (
          <div className="stacked">
            <pre className="pdissect__code stacked__prompt">{stackedPrompt.prompt}</pre>
            <div className="stacked__figure">
              <figure className="figure">
                <div className="figure__frame">
                  <img src={stackedPrompt.figure.src} alt={stackedPrompt.figure.caption} />
                </div>
                <figcaption className="figure__caption">
                  <strong>Fig. {figureStart + 1}.</strong> {stackedPrompt.figure.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        )}

        {figures.length > 0 && (
          <div className="slide__figures">
            {figures.map((fig, i) => (
              <figure className={`figure${fig.large ? ' figure--large' : ''}`} key={i}>
                <div className="figure__frame">
                  {fig.src ? (
                    <img src={fig.src} alt={fig.caption} />
                  ) : (
                    <div className="figure__placeholder">{fig.placeholder ?? 'figura'}</div>
                  )}
                </div>
                <figcaption className="figure__caption">
                  <strong>Fig. {figureStart + i + 1}.</strong> {fig.caption}
                  {fig.source && (
                    <> — <a className="figure__source" href={fig.source.href} target="_blank" rel="noopener noreferrer">
                      {fig.source.label}
                    </a></>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>

      <span className="slide__number">{String(number).padStart(2, '0')}</span>
    </section>
  )
}
