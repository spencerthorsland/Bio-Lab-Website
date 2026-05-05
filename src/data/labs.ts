export interface LabSection {
  title: string;
  content: string | string[];
  type: 'text' | 'list' | 'table' | 'data-viz';
  data?: any;
}

export interface ExperimentPhoto {
  url: string;
  caption: string;
}

export interface Lab {
  id: string;
  title: string;
  category: string;
  summary: string;
  date: string;
  filePath: string;
  type: 'pdf' | 'image';
  nativeContent?: LabSection[];
  photos?: ExperimentPhoto[];
}

export const labs: Lab[] = [
  {
    id: 'fermentation-detailed',
    title: 'Lab 5: Fermentation Experiment',
    category: 'Biotechnology',
    summary: 'A detailed investigation into how sugar concentrations affect CO2 production in yeast fermentation.',
    date: 'Sept 24, 2025',
    filePath: '/labs/Bio Lab Paper-2.pdf',
    type: 'pdf',
    nativeContent: [
      {
        title: 'Hypothesis',
        type: 'text',
        content: 'Increasing the amount of sugar provided to the yeast would increase the rate of fermentation, thereby producing more CO2. This is measured by the circumference of a balloon attached to the test tubes.'
      },
      {
        title: 'Experimental Data',
        type: 'table',
        data: {
          headers: ['Tube Name', 'Sugar (mL)', 'Water (mL)', 'CO2 (cm)'],
          rows: [
            ['Control', '0', '40', '0'],
            ['Treatment 1', '10', '30', '15.5'],
            ['Treatment 2', '15', '25', '16'],
            ['Treatment 3', '20', '20', '16.5']
          ]
        },
        content: 'The data shows a clear positive correlation between sugar concentration and metabolic output.'
      },
      {
        title: 'Conclusion',
        type: 'text',
        content: 'The results supported the hypothesis. Yeast cells efficiently break down glucose through glycolysis and fermentation, producing ethanol and carbon dioxide as the primary byproducts.'
      }
    ],
    photos: [
      { url: '/labs/fermentation_setup.jpg', caption: 'Initial setup with test tubes and yeast.' },
      { url: '/labs/fermentation_results.jpg', caption: 'Final CO2 output visualized via balloons.' }
    ]
  },
  {
    id: 'cell-inquiry',
    title: 'Cellular Inquiry Lab',
    category: 'Cell Biology',
    summary: 'Analysis of onion root tip cells to estimate the relative time spent in each phase of the cell cycle.',
    date: 'Oct 8, 2025',
    filePath: '/labs/Bio Lab.pdf',
    type: 'pdf',
    nativeContent: [
      {
        title: 'Cell Cycle Distribution',
        type: 'table',
        data: {
          headers: ['Phase', 'Class Totals', 'Percentage', 'Time (min)'],
          rows: [
            ['Interphase', '190', '66%', '950.4'],
            ['Prophase', '32', '11%', '158.4'],
            ['Metaphase', '29', '10%', '144'],
            ['Anaphase', '20', '7%', '100.8'],
            ['Telophase', '17', '6%', '86.4']
          ]
        },
        content: 'Interphase is the longest phase, reflecting that a majority of the cell cycle is spent in growth and DNA replication.'
      }
    ]
  },
  {
    id: 'microscope-lab',
    title: 'Cell Microscope Lab',
    category: 'Microscopy',
    summary: 'Microscopic examination of various cell types and structures using advanced imaging techniques.',
    date: 'Fall 2025',
    filePath: '/labs/Cell Microscope Lab.pdf',
    type: 'pdf',
    nativeContent: [
      {
        title: 'Epithelial Tissue Analysis',
        type: 'table',
        data: {
          headers: ['Tissue Type', 'Layers', 'Shape', 'Location'],
          rows: [
            ['Simple Squamous', '1', 'Flat', 'Lungs/Blood Vessels'],
            ['Simple Columnar', '1', 'Tall/Rect', 'Stomach/Intestine'],
            ['Stratified Squamous', 'Multiple', 'Flat', 'Skin/Mouth'],
            ['Pseudostratified', '1', 'Tall/Irreg', 'Trachea/Lungs']
          ]
        },
        content: 'Comparative study of epithelial structures and their physiological roles.'
      },
      {
        title: 'Muscle Tissue Comparison',
        type: 'table',
        data: {
          headers: ['Type', 'Striations', 'Discs', 'Control'],
          rows: [
            ['Skeletal', 'Yes', 'No', 'Voluntary'],
            ['Cardiac', 'Yes', 'Yes', 'Involuntary'],
            ['Smooth', 'No', 'No', 'Involuntary']
          ]
        },
        content: 'Analysis of striation patterns and intercalated discs across muscle types.'
      }
    ]
  }
];
