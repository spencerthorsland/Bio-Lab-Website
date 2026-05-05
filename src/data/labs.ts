export interface TableData {
  headers: string[];
  rows: string[][];
}

export interface LabSection {
  title: string;
  content: string | string[];
  type: 'text' | 'list' | 'table';
  data?: TableData;
}

export interface ExperimentPhoto {
  url: string;
  caption: string;
  type: 'report' | 'photo' | 'diagram';
}

export interface LabStat {
  label: string;
  value: string;
}

export interface Lab {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  date: string;
  filePath: string;
  previewImage: string;
  type: 'pdf' | 'image';
  accent: 'green' | 'blue' | 'coral' | 'amber' | 'teal';
  stats: LabStat[];
  nativeContent: LabSection[];
  photos: ExperimentPhoto[];
}

const assetPath = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const labs: Lab[] = [
  {
    id: 'fermentation-experiment',
    title: 'Lab 5: Fermentation Experiment',
    shortTitle: 'Fermentation',
    category: 'Metabolism',
    summary: 'A controlled yeast investigation measuring how sugar concentration changes carbon dioxide production during fermentation.',
    date: 'Sept 24, 2025',
    filePath: assetPath('labs/Bio Lab Paper.pdf'),
    previewImage: assetPath('labs/previews/Bio Lab Paper.pdf.png'),
    type: 'pdf',
    accent: 'green',
    stats: [
      { label: 'Treatments', value: '4' },
      { label: 'Measured', value: 'CO2' },
      { label: 'Pages', value: '9' },
    ],
    nativeContent: [
      {
        title: 'Question',
        type: 'text',
        content: 'How does changing the amount of sugar available to yeast affect the amount of carbon dioxide produced during fermentation?',
      },
      {
        title: 'Experimental Data',
        type: 'table',
        data: {
          headers: ['Tube', 'Sugar', 'Water', 'CO2 Output'],
          rows: [
            ['Control', '0 mL', '40 mL', '0 cm'],
            ['Treatment 1', '10 mL', '30 mL', '15.5 cm'],
            ['Treatment 2', '15 mL', '25 mL', '16 cm'],
            ['Treatment 3', '20 mL', '20 mL', '16.5 cm'],
          ],
        },
        content: 'Higher sugar availability increased carbon dioxide output across the treatment tubes.',
      },
      {
        title: 'Takeaway',
        type: 'text',
        content: 'The results support the idea that yeast cells use available sugar as a substrate for fermentation, releasing carbon dioxide as a visible product.',
      },
    ],
    photos: [
      {
        url: assetPath('labs/previews/Bio Lab Paper.pdf.png'),
        caption: 'Report cover for the fermentation experiment.',
        type: 'report',
      },
    ],
  },
  {
    id: 'cellular-inquiry',
    title: 'Cellular Inquiry Lab',
    shortTitle: 'Cell Cycle',
    category: 'Cell Biology',
    summary: 'Analysis of onion root tip cells to estimate how much time cells spend in each phase of the cell cycle.',
    date: 'Oct 8, 2025',
    filePath: assetPath('labs/Bio Lab.pdf'),
    previewImage: assetPath('labs/previews/Bio Lab.pdf.png'),
    type: 'pdf',
    accent: 'blue',
    stats: [
      { label: 'Cells Counted', value: '288' },
      { label: 'Top Phase', value: 'Interphase' },
      { label: 'Pages', value: '12' },
    ],
    nativeContent: [
      {
        title: 'Cell Cycle Distribution',
        type: 'table',
        data: {
          headers: ['Phase', 'Class Totals', 'Percentage', 'Time'],
          rows: [
            ['Interphase', '190', '66%', '950.4 min'],
            ['Prophase', '32', '11%', '158.4 min'],
            ['Metaphase', '29', '10%', '144 min'],
            ['Anaphase', '20', '7%', '100.8 min'],
            ['Telophase', '17', '6%', '86.4 min'],
          ],
        },
        content: 'Most observed cells were in interphase, matching the expectation that cells spend most of the cycle growing and replicating DNA.',
      },
      {
        title: 'Interpretation',
        type: 'text',
        content: 'The class data shows mitosis as a smaller but highly visible part of the cell cycle, with interphase dominating the timeline.',
      },
    ],
    photos: [
      {
        url: assetPath('labs/previews/Bio Lab.pdf.png'),
        caption: 'Cellular inquiry report preview.',
        type: 'report',
      },
      {
        url: assetPath('labs/Cell cycle.jpg'),
        caption: 'Cell cycle visual reference used in the archive.',
        type: 'diagram',
      },
    ],
  },
  {
    id: 'microscope-tissues',
    title: 'Lab 8: Microscopes and Tissues',
    shortTitle: 'Microscopy',
    category: 'Microscopy',
    summary: 'Microscopic comparison of epithelial and muscle tissues with attention to structure, location, and function.',
    date: 'Fall 2025',
    filePath: assetPath('labs/Cell Microscope Lab.pdf'),
    previewImage: assetPath('labs/previews/Cell Microscope Lab.pdf.png'),
    type: 'pdf',
    accent: 'teal',
    stats: [
      { label: 'Tissue Sets', value: '2' },
      { label: 'Focus', value: 'Structure' },
      { label: 'Pages', value: '8' },
    ],
    nativeContent: [
      {
        title: 'Epithelial Tissue Analysis',
        type: 'table',
        data: {
          headers: ['Tissue Type', 'Layers', 'Shape', 'Location'],
          rows: [
            ['Simple squamous', '1', 'Flat', 'Lungs and blood vessels'],
            ['Simple columnar', '1', 'Tall', 'Stomach and intestine'],
            ['Stratified squamous', 'Multiple', 'Flat', 'Skin and mouth'],
            ['Pseudostratified', '1', 'Irregular', 'Trachea and lungs'],
          ],
        },
        content: 'The tissue comparisons connect cell arrangement to the role each tissue performs in the body.',
      },
      {
        title: 'Muscle Tissue Comparison',
        type: 'table',
        data: {
          headers: ['Type', 'Striations', 'Discs', 'Control'],
          rows: [
            ['Skeletal', 'Yes', 'No', 'Voluntary'],
            ['Cardiac', 'Yes', 'Yes', 'Involuntary'],
            ['Smooth', 'No', 'No', 'Involuntary'],
          ],
        },
        content: 'Visible structure helps separate skeletal, cardiac, and smooth muscle tissue.',
      },
    ],
    photos: [
      {
        url: assetPath('labs/previews/Cell Microscope Lab.pdf.png'),
        caption: 'Microscopy lab report preview.',
        type: 'report',
      },
    ],
  },
  {
    id: 'biomechanics-model',
    title: 'Biomechanics Model Lab',
    shortTitle: 'Biomechanics',
    category: 'Anatomy',
    summary: 'A visual model comparing quadruped and biped limb placement, joints, and stability using a hands-on classroom build.',
    date: 'Fall 2025',
    filePath: assetPath('labs/BIO LAB 67.pdf'),
    previewImage: assetPath('labs/previews/BIO LAB 67.pdf.png'),
    type: 'pdf',
    accent: 'coral',
    stats: [
      { label: 'Models', value: '2' },
      { label: 'Format', value: 'Photo Lab' },
      { label: 'Pages', value: '1' },
    ],
    nativeContent: [
      {
        title: 'Model Focus',
        type: 'list',
        content: [
          'Quadruped structure with front and back leg attachment points.',
          'Biped structure showing how weight shifts when fewer limbs support the model.',
          'Joint labels for pelvis, femur, knee, tibia, fibula, ankle, and foot analogs.',
        ],
      },
      {
        title: 'Takeaway',
        type: 'text',
        content: 'The model makes the tradeoff between stability and limb specialization visible by turning body plan differences into a physical build.',
      },
    ],
    photos: [
      {
        url: assetPath('labs/previews/BIO LAB 67.pdf.png'),
        caption: 'Photo collage and model notes from the biomechanics build.',
        type: 'photo',
      },
    ],
  },
  {
    id: 'bio-scavenger-hunt',
    title: 'Bio Scavenger Hunt',
    shortTitle: 'Field Hunt',
    category: 'Ecology',
    summary: 'A field archive documenting ecosystem examples such as abiotic factors, autotrophs, symbiosis, fungi, insects, and human disturbance.',
    date: 'Fall 2025',
    filePath: assetPath('labs/Bio Lab-2.pdf'),
    previewImage: assetPath('labs/previews/Bio Lab-2.pdf.png'),
    type: 'pdf',
    accent: 'amber',
    stats: [
      { label: 'Finds', value: '26' },
      { label: 'Setting', value: 'Field' },
      { label: 'Pages', value: '4' },
    ],
    nativeContent: [
      {
        title: 'Archive Targets',
        type: 'list',
        content: [
          'Abiotic factor, autotroph, conifer, fruit, aquatic organism, and heterotroph.',
          'Symbiosis examples, camouflage, decomposing matter, and fungi.',
          'Human disturbance and species comparisons in the local environment.',
        ],
      },
      {
        title: 'Field Angle',
        type: 'text',
        content: 'The scavenger hunt turns ecology vocabulary into observable evidence by matching course terms to real organisms and environmental features.',
      },
    ],
    photos: [
      {
        url: assetPath('labs/previews/Bio Lab-2.pdf.png'),
        caption: 'Scavenger hunt script and field observation list.',
        type: 'report',
      },
    ],
  },
  {
    id: 'cell-cycle-visual',
    title: 'Cell Cycle Visual',
    shortTitle: 'Cycle Visual',
    category: 'Biology Visual',
    summary: 'A standalone visual asset for reviewing the major stages of the cell cycle and connecting them back to the cell inquiry project.',
    date: 'Fall 2025',
    filePath: assetPath('labs/Cell cycle.jpg'),
    previewImage: assetPath('labs/previews/Cell cycle.jpg.png'),
    type: 'image',
    accent: 'blue',
    stats: [
      { label: 'Media', value: 'Image' },
      { label: 'Topic', value: 'Mitosis' },
      { label: 'Linked Lab', value: 'Cell' },
    ],
    nativeContent: [
      {
        title: 'Included Stages',
        type: 'list',
        content: ['Interphase', 'Prophase', 'Metaphase', 'Anaphase', 'Telophase', 'Cytokinesis'],
      },
      {
        title: 'Use in the Archive',
        type: 'text',
        content: 'This visual supports the cellular inquiry lab by keeping the cell-cycle sequence easy to reference while reading the full report.',
      },
    ],
    photos: [
      {
        url: assetPath('labs/Cell cycle.jpg'),
        caption: 'Cell cycle image asset.',
        type: 'diagram',
      },
    ],
  },
];

export const labStats = {
  projects: labs.length,
  reports: labs.filter((lab) => lab.type === 'pdf').length,
  visuals: labs.reduce((count, lab) => count + lab.photos.length, 0),
};
