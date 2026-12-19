import { useEffect, useState } from 'react';
import RulesPage from '../../chore/RulesPage/RulesPage';
import { classes } from './classData';

const documents = import.meta.glob('./content/*.md', {
  import: 'default',
  query: '?raw',
});

const linkedDocumentRoutes = Object.fromEntries(
  classes.flatMap((classOption) =>
    classOption.specializations.flatMap((specialization) =>
      (specialization.relatedDocuments ?? []).map((document) => [
        `${document.file}.md`,
        `#/classes/${classOption.id}/${specialization.id}/${document.id}`,
      ]),
    ),
  ),
);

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

const normalizeDocumentHeadings = (content) => {
  let headingCount = 0;
  return content.replace(/^# (.+)$/gm, (heading) => {
    headingCount += 1;
    return headingCount === 1 ? heading : `## ${heading.slice(2)}`;
  });
};

const resolveDocumentLinks = (content) =>
  content.replace(/\]\(\.\/([^)\s]+\.md)\)/g, (link, filename) =>
    linkedDocumentRoutes[filename]
      ? `](${linkedDocumentRoutes[filename]})`
      : link,
  );

const ClassDocument = ({ classId, specializationId, documentId }) => {
  const classOption = classes.find(({ id }) => id === classId);
  const specialization = classOption.specializations.find(
    ({ id }) => id === specializationId,
  );
  const relatedDocument = specialization?.relatedDocuments?.find(
    ({ id }) => id === documentId,
  );
  const filename =
    relatedDocument?.file ?? specialization?.file ?? classOption.file;
  const specializationLinks = specializationId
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
    window.scrollTo(0, 0);
    let active = true;
    readDocument(filename)
      .then((mainDocument) => {
        const content = resolveDocumentLinks(
          [normalizeDocumentHeadings(mainDocument), specializationLinks]
            .filter(Boolean)
            .join('\n\n'),
        );
        if (active) {
          setLoadedDocument({ key: filename, content });
        }
      })
      .catch((error) => {
        if (active) {
          setLoadedDocument({ key: filename, error });
        }
      });
    return () => {
      active = false;
    };
  }, [filename, specializationLinks]);

  const isDocumentReady =
    loadedDocument?.key === filename && loadedDocument.content;
  const isDocumentError =
    loadedDocument?.key === filename && loadedDocument.error;
  const title = relatedDocument
    ? `${classOption.label}: ${specialization.label}: ${relatedDocument.label}`
    : specialization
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
      levelShortcuts={!documentId}
    />
  );
};

export default ClassDocument;
