import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import './RulesPage.css';

const headingId = (name) =>
  `section-${name.toLowerCase().replace(/\s+/g, '-')}`;

const SectionHeading = ({ children }) => (
  <h2 id={headingId(String(children))} tabIndex={-1}>
    {children}
  </h2>
);

const LevelHeading = ({ children }) => {
  const name = String(children);
  return /^level \d+$/i.test(name) ? (
    <h3 id={headingId(name)} tabIndex={-1}>
      {children}
    </h3>
  ) : (
    <h3>{children}</h3>
  );
};

const RulesTable = ({ children }) => (
  <div className="rules-table-wrap">
    <table>{children}</table>
  </div>
);

const components = { h2: SectionHeading, table: RulesTable };

const goToSection = (name) => {
  const heading = document.getElementById(headingId(name));
  if (heading) {
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: 'start' });
  }
};

const RulesPage = ({ content, title, toolbar, status, levelShortcuts }) => {
  const sections = [...content.matchAll(/^## (.+)$|^### (level \d+)[ \t]*$/gim)]
    .filter((match) => match[1] || levelShortcuts)
    .map((match) => ({
      name: (match[1] || match[2]).replace(/^level/i, 'Level'),
      isLevel: Boolean(match[2]),
    }));

  return (
    <div className="rules-page">
      {toolbar && <div className="rules-toolbar">{toolbar}</div>}
      <div className="rules-layout">
        {status ? (
          <p className="rules-status" role={status.error ? 'alert' : 'status'}>
            {status.message}
          </p>
        ) : (
          <>
            <aside className="rules-sidebar">
              <nav aria-label={`${title} on this page`}>
                <p className="rules-sidebar-title">On this page</p>
                <ul>
                  {sections.map(({ name, isLevel }) => (
                    <li
                      key={name}
                      className={isLevel ? 'rules-level-shortcut' : undefined}
                    >
                      <button type="button" onClick={() => goToSection(name)}>
                        {name}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
            <article className="rules-content">
              <p className="rules-eyebrow">Create your hero</p>
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={
                  levelShortcuts
                    ? { ...components, h3: LevelHeading }
                    : components
                }
              >
                {content}
              </ReactMarkdown>
            </article>
          </>
        )}
      </div>
    </div>
  );
};

export default RulesPage;
