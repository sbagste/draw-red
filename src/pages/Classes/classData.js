export const classes = [
  {
    id: 'mage',
    label: 'Mage',
    file: 'mage',
    specializations: [
      {
        id: 'death-caller',
        label: 'Death Caller',
        file: 'mage-death-caller',
        relatedDocuments: [
          {
            id: 'minion-rules',
            label: 'Minion Rules',
            file: 'mage-death-caller-minion-rules',
          },
          {
            id: 'portfolio',
            label: 'Portfolio',
            file: 'mage-death-caller-portfolio',
          },
        ],
      },
      { id: 'evoker', label: 'Evoker', file: 'mage-evoker' },
      {
        id: 'knight-enchanter',
        label: 'Knight-Enchanter',
        file: 'mage-knight-enchanter',
      },
      { id: 'primal-mage', label: 'Primal Mage', file: 'mage-primal-mage' },
      {
        id: 'spirit-healer',
        label: 'Spirit Healer',
        file: 'mage-spirit-healer',
      },
    ],
  },
  {
    id: 'warrior',
    label: 'Warrior',
    file: 'warrior',
    specializations: [
      { id: 'berserker', label: 'Berserker', file: 'warrior-berserker' },
      { id: 'champion', label: 'Champion', file: 'warrior-champion' },
      { id: 'reaver', label: 'Reaver', file: 'warrior-reaver' },
      { id: 'slayer', label: 'Slayer', file: 'warrior-slayer' },
      { id: 'templar', label: 'Templar', file: 'warrior-templar' },
    ],
  },
  {
    id: 'rogue',
    label: 'Rogue',
    file: 'rogue',
    specializations: [
      { id: 'agent', label: 'Agent', file: 'rogue-agent' },
      { id: 'assassin', label: 'Assassin', file: 'rogue-assassin' },
      { id: 'duelist', label: 'Duelist', file: 'rogue-duelist' },
      {
        id: 'ranger',
        label: 'Ranger',
        file: 'rogue-ranger',
        relatedDocuments: [
          {
            id: 'companion-rules',
            label: 'Companion Rules',
            file: 'rogue-ranger-companion-rules',
          },
          {
            id: 'companions',
            label: 'Companions',
            file: 'rogue-ranger-companions',
          },
        ],
      },
      { id: 'tempest', label: 'Tempest', file: 'rogue-tempest' },
    ],
  },
];
