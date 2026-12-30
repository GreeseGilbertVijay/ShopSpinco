// Server-only: correct answers live here so they never reach the client bundle.
// Do not import this file from a 'use client' component.

export interface CytivaDayQuestion {
  // Product category, used as the competency area on the scorecard.
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export const MARKS_PER_QUESTION = 10;

export const CYTIVA_DAY_QUESTIONS: CytivaDayQuestion[] = [
  {
    category: 'Gradient Media',
    question:
      'Which of the following cell types can be isolated using density gradient centrifugation?',
    options: [
      'Lymphocytes and monocytes',
      'Neutrophils and granulocytes',
      'Stem cells and other specific cell populations',
      'All of the above',
    ],
    correctIndex: 3,
  },
  {
    category: 'Gradient Media',
    question:
      'Which of the following properties is most important when selecting a density gradient medium for isolating viable cells?',
    options: [
      'High viscosity and high osmolality.',
      'Low viscosity, appropriate osmolality, and biocompatibility.',
      'High protein-binding capacity.',
      'Strong ionic interactions with cell membranes.',
    ],
    correctIndex: 1,
  },
  {
    category: 'Gradient Media',
    question:
      'A researcher wants to isolate specific cell populations from a heterogeneous biological sample. Which approach would be most appropriate?',
    options: [
      'Size-exclusion chromatography.',
      'Affinity chromatography.',
      'Density gradient centrifugation.',
      'Ion-exchange chromatography.',
    ],
    correctIndex: 2,
  },
  {
    category: 'Gradient Media',
    question:
      'A customer is working on isolating subcellular organelles from tissue homogenates. What is the most important consideration when recommending a density gradient medium?',
    options: [
      'The medium should have high protein-binding capacity.',
      'The medium should maintain suitable osmotic conditions and minimize damage to organelles during separation.',
      'The medium should have high ionic strength to improve organelle binding.',
      'The medium should selectively bind nucleic acids.',
    ],
    correctIndex: 1,
  },
  {
    category: 'Gradient Media',
    question:
      'What is the fundamental difference between continuous and discontinuous density gradients?',
    options: [
      'Continuous gradients have a gradual change in density, whereas discontinuous gradients consist of distinct density layers.',
      'Continuous gradients are used only for proteins, whereas discontinuous gradients are used only for cells.',
      'Continuous gradients do not require centrifugation.',
      'Discontinuous gradients separate particles exclusively based on size.',
    ],
    correctIndex: 0,
  },
  {
    category: 'Impurity Analysis',
    question:
      'Which of the following customers would be the most relevant target audience for Cytiva HCP and PrismA ELISA kits?',
    options: [
      'Academic laboratories primarily involved in basic microbiology research.',
      'Pharmaceutical and biotechnology companies involved in recombinant protein and monoclonal antibody manufacturing.',
      'Clinical diagnostic laboratories performing routine blood testing.',
      'Food and beverage industries involved in microbial quality testing.',
    ],
    correctIndex: 1,
  },
  {
    category: 'Impurity Analysis',
    question:
      'What is the primary purpose of an HCP ELISA assay during biopharmaceutical manufacturing?',
    options: [
      'To quantify the concentration of the therapeutic monoclonal antibody.',
      'To detect and quantify residual host cell proteins in a purified biopharmaceutical product.',
      'To determine the molecular weight of the therapeutic protein.',
      'To measure the endotoxin concentration in the final product.',
    ],
    correctIndex: 1,
  },
  {
    category: 'Impurity Analysis',
    question:
      'Why is monitoring residual HCP levels important during the manufacturing of therapeutic proteins?',
    options: [
      'HCPs improve the stability of the therapeutic protein.',
      'Residual HCPs may cause immunogenicity or affect the safety and quality of the final product.',
      'HCPs increase the binding affinity of monoclonal antibodies.',
      'HCPs are essential for maintaining protein purity.',
    ],
    correctIndex: 1,
  },
  {
    category: 'Impurity Analysis',
    question:
      'What is the primary purpose of a Protein A ELISA assay in monoclonal antibody manufacturing?',
    options: [
      'To quantify residual Protein A leached from the affinity chromatography resin into the purified antibody product.',
      'To determine the concentration of monoclonal antibodies.',
      'To measure residual host cell DNA.',
      'To assess the glycosylation profile of antibodies.',
    ],
    correctIndex: 0,
  },
  {
    category: 'Impurity Analysis',
    question:
      'During monoclonal antibody purification, a customer is using Protein A affinity chromatography. Why is it important to monitor residual Protein A in the purified product?',
    options: [
      'Protein A improves the biological activity of the antibody.',
      'Leached Protein A can remain as a process-related impurity and must be monitored to ensure product quality and safety.',
      'Protein A increases the yield of the purification process.',
      'Protein A prevents antibody aggregation.',
    ],
    correctIndex: 1,
  },
  {
    category: 'Mag Beads Extraction Kits',
    question:
      'What is the primary principle behind magnetic bead-based DNA extraction?',
    options: [
      'Separation of DNA based on molecular weight.',
      'Binding of DNA to functionalized magnetic particles under specific buffer conditions, followed by magnetic separation.',
      'Separation of DNA based on electrical charge using an electrophoresis system.',
      'Precipitation of DNA using organic solvents only.',
    ],
    correctIndex: 1,
  },
  {
    category: 'Mag Beads Extraction Kits',
    question:
      'What is the primary advantage of using magnetic beads over conventional spin-column-based DNA extraction methods?',
    options: [
      'Magnetic beads eliminate the need for lysis buffers.',
      'Magnetic beads enable automation, high-throughput processing and reduced centrifugation requirements.',
      'Magnetic beads can extract only plasmid DNA.',
      'Magnetic beads eliminate the need for washing steps.',
    ],
    correctIndex: 1,
  },
  {
    category: 'Mag Beads Extraction Kits',
    question:
      'Which of the following nucleic acid types can generally be isolated using appropriately designed magnetic bead-based extraction chemistry?',
    options: [
      'Genomic DNA only.',
      'Plasmid DNA only.',
      'Both genomic DNA and plasmid DNA, depending on the extraction chemistry.',
      'Proteins and lipids only.',
    ],
    correctIndex: 2,
  },
  {
    category: 'Mag Beads Extraction Kits',
    question:
      'A customer is processing hundreds of biological samples daily and wants to reduce manual intervention while improving extraction throughput.\nWhich feature of magnetic bead-based DNA extraction would be most beneficial?',
    options: [
      'Requirement for multiple centrifugation steps.',
      'Compatibility with automated liquid-handling and magnetic separation platforms.',
      'Requirement for organic solvent extraction.',
      'Manual transfer of DNA between multiple centrifuge tubes.',
    ],
    correctIndex: 1,
  },
  {
    category: 'Mag Beads Extraction Kits',
    question:
      'Which of the following sample types can potentially be processed using appropriately optimized magnetic bead-based DNA extraction protocols?',
    options: [
      'Whole blood.',
      'Bacterial and mammalian cell cultures.',
      'Tissue samples.',
      'All of the above.',
    ],
    correctIndex: 3,
  },
  {
    category: 'Western Blotting',
    question:
      'Which Cytiva product is commonly used for protein transfer during Western blotting?',
    options: [
      'Amersham Protran Nitrocellulose Membrane',
      'Sephadex G-25',
      'HiTrap Q HP',
      'Superdex 200',
    ],
    correctIndex: 0,
  },
  {
    category: 'Western Blotting',
    question:
      'Which membrane is available from Cytiva for Western blotting?',
    options: [
      'PVDF membrane',
      'Silica membrane',
      'Cellulose acetate membrane',
      'Nylon mesh',
    ],
    correctIndex: 0,
  },
  {
    category: 'Western Blotting',
    question:
      'What is the primary function of blocking buffer in Western blotting?',
    options: [
      'To separate proteins',
      'To prevent non-specific antibody binding',
      'To transfer proteins',
      'To stain DNA',
    ],
    correctIndex: 1,
  },
  {
    category: 'Western Blotting',
    question:
      'Which detection method is commonly used with HRP-conjugated secondary antibodies?',
    options: [
      'Coomassie staining',
      'ECL chemiluminescence',
      'Silver staining',
      'Ponceau S staining',
    ],
    correctIndex: 1,
  },
  {
    category: 'Western Blotting',
    question:
      'What is the purpose of a stripping buffer in Western blotting?',
    options: [
      'To remove antibodies from the membrane for reprobing',
      'To transfer proteins faster',
      'To fix proteins in the gel',
      'To increase protein expression',
    ],
    correctIndex: 0,
  },
  {
    category: 'Tagged Protein Purification',
    question:
      'What is the primary mechanism behind His-tagged protein purification using HisTrap columns?',
    options: [
      'Hydrophobic interaction chromatography',
      'Immobilized metal ion affinity chromatography (IMAC)',
      'Ion-exchange chromatography',
      'Size-exclusion chromatography',
    ],
    correctIndex: 1,
  },
  {
    category: 'Tagged Protein Purification',
    question:
      'What is the primary role of imidazole in His-tag purification?',
    options: [
      'Increases protein molecular weight',
      'Competes with histidine residues for binding to nickel ions',
      'Activates the protein',
      'Prevents protein aggregation',
    ],
    correctIndex: 1,
  },
  {
    category: 'Tagged Protein Purification',
    question:
      'Which Cytiva affinity resin is commonly used for GST-tagged protein purification?',
    options: [
      'Ni Sepharose 6 Fast Flow',
      'Glutathione Sepharose 4 Fast Flow',
      'Q Sepharose Fast Flow',
      'Superdex 200 Increase',
    ],
    correctIndex: 1,
  },
  {
    category: 'Tagged Protein Purification',
    question:
      'During His-tag purification, the target protein is detected in the flow-through fraction. What could be the reason?',
    options: [
      'Excessive imidazole in the binding buffer',
      'Insufficient protein concentration',
      'High molecular weight of the protein',
      'Excessive column equilibration',
    ],
    correctIndex: 0,
  },
  {
    category: 'Tagged Protein Purification',
    question:
      'Why is EDTA generally avoided in the binding buffer during Ni Sepharose affinity purification?',
    options: [
      'It increases buffer viscosity',
      'It chelates nickel ions from the affinity resin',
      'It denatures the His-tag',
      'It increases protein aggregation',
    ],
    correctIndex: 1,
  },
  {
    category: 'Tagged Protein Purification',
    question:
      'Which Cytiva affinity chromatography product is designed for purification of Strep-tag II fusion proteins?',
    options: [
      'HisTrap HP',
      'StrepTrap HP',
      'GSTrap HP',
      'HiTrap Q HP',
    ],
    correctIndex: 1,
  },
  {
    category: 'Centrifugal Filter',
    question:
      'What is the primary principle behind protein concentration using a centrifugal filter?',
    options: [
      'Ion-exchange chromatography',
      'Ultrafiltration through a semipermeable membrane',
      'Hydrophobic interaction',
      'Affinity binding',
    ],
    correctIndex: 1,
  },
  {
    category: 'Centrifugal Filter',
    question:
      'What does MWCO (Molecular Weight Cut-Off) indicate in a centrifugal filter?',
    options: [
      'Maximum sample volume',
      'Approximate molecular size threshold for membrane retention',
      'Maximum centrifugation speed',
      'Protein concentration limit',
    ],
    correctIndex: 1,
  },
  {
    category: 'Centrifugal Filter',
    question:
      'A researcher wants to concentrate a 50 kDa protein. Which MWCO would generally be a suitable starting choice?',
    options: [
      '100 kDa',
      '50 kDa',
      '10 kDa',
      '300 kDa',
    ],
    correctIndex: 2,
  },
  {
    category: 'Centrifugal Filter',
    question:
      'During centrifugal filtration, why do salts and other small molecules pass through the membrane?',
    options: [
      'They bind to the membrane',
      'Their size allows them to pass through the membrane pores',
      'They are degraded during centrifugation',
      'They become insoluble',
    ],
    correctIndex: 1,
  },
  {
    category: 'Centrifugal Filter',
    question:
      'How can buffer exchange be performed using a centrifugal filter?',
    options: [
      'By increasing protein loading',
      'By repeatedly adding the desired buffer and concentrating the retained sample',
      'By increasing the MWCO during centrifugation',
      'By adding imidazole to the membrane',
    ],
    correctIndex: 1,
  },
  {
    category: 'Cell Culture Media',
    question:
      'What is the primary function of cell culture media in mammalian cell culture?',
    options: [
      'To facilitate only cell attachment to culture vessels.',
      'To provide essential nutrients, amino acids, vitamins, salts and other components required for cell growth and productivity.',
      'To selectively eliminate unwanted proteins from the culture.',
      'To prevent all microbial contamination without additional measures.',
    ],
    correctIndex: 1,
  },
  {
    category: 'Cell Culture Media',
    question:
      'What is the key difference between chemically defined media and serum-containing media?',
    options: [
      'Chemically defined media contain no nutrients.',
      'Chemically defined media have individually known chemical components, whereas serum-containing media include complex, variable biological components.',
      'Serum-containing media are exclusively used for bacterial cultures.',
      'Chemically defined media cannot support mammalian cell growth.',
    ],
    correctIndex: 1,
  },
  {
    category: 'Cell Culture Media',
    question:
      'Which of the following cell lines is commonly used in biopharmaceutical manufacturing for the production of therapeutic monoclonal antibodies?',
    options: [
      'CHO cells.',
      'E. coli.',
      'Saccharomyces cerevisiae exclusively.',
      'Bacillus subtilis.',
    ],
    correctIndex: 0,
  },
  {
    category: 'Cell Culture Media',
    question:
      'A biopharmaceutical customer wants to transition from serum-containing media to serum-free or chemically defined media for monoclonal antibody production.\nWhat would be the most important benefit of this transition?',
    options: [
      'Increased variability between production batches.',
      'Better process consistency, reduced risk of animal-derived contaminants and improved process control.',
      'Elimination of the need for bioreactors.',
      'Elimination of downstream purification requirements.',
    ],
    correctIndex: 1,
  },
  {
    category: 'Cell Culture Media',
    question:
      'Which of the following buffers is commonly used to maintain physiological pH in mammalian cell culture?',
    options: [
      'Tris buffer',
      'HEPES buffer',
      'Citrate buffer',
      'Glycine buffer',
    ],
    correctIndex: 1,
  },
  {
    category: 'Cell Culture Media',
    question:
      'Which combination of antibiotics is commonly used to control bacterial contamination in mammalian cell culture?',
    options: [
      'Penicillin and Streptomycin',
      'Ampicillin and Kanamycin',
      'Gentamicin and Chloramphenicol',
      'Tetracycline and Erythromycin',
    ],
    correctIndex: 0,
  },
  {
    category: 'Cell Culture Media',
    question:
      'What is the primary function of trypsin in adherent mammalian cell culture?',
    options: [
      'To promote cell attachment to culture vessels.',
      'To enzymatically detach adherent cells from the culture surface by degrading adhesion-associated proteins.',
      'To increase the pH of the culture medium.',
      'To prevent cell aggregation during freezing.',
    ],
    correctIndex: 1,
  },
];

export interface CytivaDayQuestionView {
  index: number;
  total: number;
  question: string;
  options: string[];
}

export function sanitizeQuestion(index: number): CytivaDayQuestionView | null {
  const q = CYTIVA_DAY_QUESTIONS[index];
  if (!q) return null;
  return {
    index,
    total: CYTIVA_DAY_QUESTIONS.length,
    question: q.question,
    options: q.options,
  };
}
