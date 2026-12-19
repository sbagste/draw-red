import RulesPage from '../../chore/RulesPage/RulesPage';
import { classes } from './classData';

const content = [
  '# Classes',
  'Choose a class to explore its rules and specializations.',
  ...classes.flatMap((classOption) => [
    `## ${classOption.label}`,
    `[Explore ${classOption.label}](#/classes/${classOption.id})`,
  ]),
].join('\n\n');

const Classes = () => <RulesPage content={content} title="Classes" />;

export default Classes;
