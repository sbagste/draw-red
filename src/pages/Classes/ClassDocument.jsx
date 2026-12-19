import { useEffect, useState } from 'react';
import RulesPage from '../../chore/RulesPage/RulesPage';
import { classes } from './classData';

const documents = import.meta.glob('./content/*.md', {
  import: 'default',
  query: '?raw',
});

const linkedDocumentSections = {
  'mage-death-caller-minion-rules.md': 'minion-rules',
  'mage-death-caller-portfolio.md': 'portfolio',
  'rogue-ranger-companion-rules.md': 'companion-rules',
  'rogue-ranger-companions.md': 'companions',
};

const readDocument = async (filename) => {
  const loadDocument = documents[`./content/${filename}.md`];
  if (!loadDocument) {
    throw new Error(`Missing class document: ${filename}.md`);
  }
  const content = await loadDocument();
  if (typeof content !== 'string') {
    throw new Error(`Invalid class document: ${filename}.md`);
  }
  return content;
};

const appendSupplement = (content) => content.replace(/^# (.+)$/gm, '## $1');

const resolveDocumentLinks = (content) =>
  content.replace(/\]\(\.\/([^)\s]+\.md)\)/g, (link, filename) =>
    linkedDocumentSections[filename]
      ? `](#section-${linkedDocumentSections[filename]})`
      : link,
  );

const ClassDocument = ({ classId, specializationId }) => {
  const classOption = classes.find(({ id }) => id === classId);
  const specialization = classOption.specializations.find(
    ({ id }) => id === specializationId,
  );
  const filename = specialization?.file ?? classOption.file;
  const supplements = specialization?.supplemental ?? [];
  const documentKey = [filename, ...supplements].join('|');
  const specializationLinks = specialization
    ? ''
    : [
        '## Specializations',
        classOption.specializations
          .map(
            (item) =>
              `- [${item.label}](#/classes/${classOption.id}/${item.id})`,
          )
          .join('\n'),
      ].join('\n\n');
  const [loadedDocument, setLoadedDocument] = useState(null);

  useEffect(() => {
    let active = true;
    Promise.all(documentKey.split('|').map(readDocument))
      .then(([mainDocument, ...supplementalDocuments]) => {
        const content = resolveDocumentLinks(
          [
            mainDocument,
            ...supplementalDocuments.map(appendSupplement),
            specializationLinks,
          ]
            .filter(Boolean)
            .join('\n\n'),
        );
        if (active) {
          setLoadedDocument({ key: documentKey, content });
        }
      })
      .catch((error) => {
        if (active) {
          setLoadedDocument({ key: documentKey, error });
        }
      });
    return () => {
      active = false;
    };
  }, [documentKey, specializationLinks]);

  const isDocumentReady =
    loadedDocument?.key === documentKey && loadedDocument.content;
  const isDocumentError =
    loadedDocument?.key === documentKey && loadedDocument.error;
  const title = specialization
    ? `${classOption.label}: ${specialization.label}`
    : classOption.label;
  const status = isDocumentReady
    ? null
    : {
        error: isDocumentError,
        message: isDocumentError
          ? `Unable to load class rules: ${isDocumentError.message}`
          : 'Loading class rules...',
      };

  return (
    <RulesPage
      content={loadedDocument?.content ?? ''}
      title={title}
      status={status}
    />
  );
};

export default ClassDocument;
