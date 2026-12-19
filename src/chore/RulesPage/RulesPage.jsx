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

const RulesPage = ({ content, title }) => {
  const sections = [...content.matchAll(/^## (.+)$/gm)].map(
    (match) => match[1],
  );

  return (
    <div className="rules-page">
      <div className="rules-layout">
        <aside className="rules-sidebar">
          <nav aria-label={`${title} on this page`}>
            <p className="rules-sidebar-title">On this page</p>
            <ul>
              {sections.map((name) => (
                <li key={name}>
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
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
            {content}
          </ReactMarkdown>
        </article>
      </div>
    </div>
  );
};

export default RulesPage;
