import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import content from './ancestries.md?raw';
import './Ancestries.css';

const ancestryNames = [...content.matchAll(/^## (.+)$/gm)].map(
  (match) => match[1],
);
const headingId = (name) =>
  `ancestry-${name.toLowerCase().replace(/\s+/g, '-')}`;

const AncestryHeading = ({ children }) => (
  <h2 id={headingId(String(children))} tabIndex={-1}>
    {children}
  </h2>
);

const RulesTable = ({ children }) => (
  <div className="ancestry-table-wrap">
    <table>{children}</table>
  </div>
);

const components = { h2: AncestryHeading, table: RulesTable };

const goToAncestry = (name) => {
  const heading = document.getElementById(headingId(name));
  if (heading) {
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: 'start' });
  }
};

const Ancestries = () => (
  <div className="ancestries-page">
    <div className="ancestries-layout">
      <aside className="ancestries-sidebar">
        <nav aria-label="Ancestries on this page">
          <p className="ancestries-sidebar-title">On this page</p>
          <ul>
            {ancestryNames.map((name) => (
              <li key={name}>
                <button type="button" onClick={() => goToAncestry(name)}>
                  {name}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <article className="ancestries-content">
        <p className="ancestries-eyebrow">Create your hero</p>
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
          {content}
        </ReactMarkdown>
      </article>
    </div>
  </div>
);

export default Ancestries;
