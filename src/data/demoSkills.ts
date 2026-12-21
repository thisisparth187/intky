import type { SkillDefinition } from '../types/domain';

export const CANONICAL_SKILLS: SkillDefinition[] = [
  { id: 'sk-python', name: 'Python', category: 'Programming' },
  { id: 'sk-ts', name: 'TypeScript', category: 'Programming' },
  { id: 'sk-js', name: 'JavaScript', category: 'Programming' },
  { id: 'sk-cpp', name: 'Embedded C', category: 'Hardware & IoT' },
  { id: 'sk-ml', name: 'Machine Learning', category: 'AI / ML' },
  { id: 'sk-dl', name: 'Deep Learning', category: 'AI / ML' },
  { id: 'sk-nn', name: 'Neural Networks', category: 'AI / ML' },
  { id: 'sk-cv', name: 'Computer Vision', category: 'AI / ML' },
  { id: 'sk-opencv', name: 'OpenCV', category: 'AI / ML' },
  { id: 'sk-imgproc', name: 'Image Processing', category: 'AI / ML' },
  { id: 'sk-pytorch', name: 'PyTorch', category: 'AI / ML' },
  { id: 'sk-nlp', name: 'NLP', category: 'AI / ML' },
  { id: 'sk-sql', name: 'SQL', category: 'Data' },
  { id: 'sk-da', name: 'Data Analysis', category: 'Data' },
  { id: 'sk-tsf', name: 'Time Series Forecasting', category: 'Data' },
  { id: 'sk-stats', name: 'Statistics', category: 'Data' },
  { id: 'sk-etl', name: 'Data Engineering', category: 'Data' },
  { id: 'sk-viz', name: 'BI & Dashboards', category: 'Data' },
  { id: 'sk-react', name: 'React', category: 'Systems & Web' },
  { id: 'sk-api', name: 'REST APIs', category: 'Systems & Web' },
  { id: 'sk-fastapi', name: 'FastAPI', category: 'Systems & Web' },
  { id: 'sk-iot', name: 'IoT Telemetry', category: 'Hardware & IoT' },
  { id: 'sk-edge', name: 'Edge Inference', category: 'Hardware & IoT' },
  { id: 'sk-ros', name: 'Industrial Robotics', category: 'Hardware & IoT' },
  { id: 'sk-a11y', name: 'Accessibility UX', category: 'Systems & Web' },
  { id: 'sk-speech', name: 'Speech Processing', category: 'AI / ML' },
];

/**
 * Explicit local skill relationship dictionary used for conservative partial credit (0.30).
 * A skill is only marked Partially Available if a defined foundational skill is present
 * in the student profile with proficiency >= 50.
 */
export const SKILL_RELATIONS: Record<
  string,
  { related: string[]; rationale: string }
> = {
  'Deep Learning': {
    related: ['Neural Networks'],
    rationale: 'Neural Networks provides foundational architecture knowledge for Deep Learning.',
  },
  'Computer Vision': {
    related: ['Image Processing', 'Deep Learning'],
    rationale: 'Image Processing or Deep Learning provides relevant foundational exposure.',
  },
  OpenCV: {
    related: ['Image Processing', 'Computer Vision'],
    rationale: 'Prior Image Processing or Computer Vision experience transfers to OpenCV pipelines.',
  },
  PyTorch: {
    related: ['Deep Learning', 'Neural Networks'],
    rationale: 'Deep Learning or Neural Networks concepts support rapid PyTorch onboarding.',
  },
  'Time Series Forecasting': {
    related: ['Data Analysis', 'Machine Learning', 'Statistics'],
    rationale: 'Data Analysis or Machine Learning provides foundational modeling workflows.',
  },
  'Machine Learning': {
    related: ['Statistics', 'Data Analysis'],
    rationale: 'Statistics or Data Analysis forms the quantitative base for Machine Learning.',
  },
  'Data Engineering': {
    related: ['SQL', 'Data Analysis'],
    rationale: 'SQL and Data Analysis support structured pipeline authoring.',
  },
  'BI & Dashboards': {
    related: ['Data Analysis', 'SQL'],
    rationale: 'Data Analysis and SQL provide metric modeling foundations.',
  },
  'Edge Inference': {
    related: ['Embedded C', 'IoT Telemetry', 'Deep Learning'],
    rationale: 'Embedded or Deep Learning background helps optimize edge model deployment.',
  },
  'IoT Telemetry': {
    related: ['Embedded C', 'Python'],
    rationale: 'Embedded C or Python scripting supports sensor stream ingestion.',
  },
  FastAPI: {
    related: ['Python', 'REST APIs'],
    rationale: 'Python and REST API design translate directly to FastAPI services.',
  },
  React: {
    related: ['TypeScript', 'JavaScript'],
    rationale: 'JavaScript or TypeScript fluency supports component-based React development.',
  },
  'Speech Processing': {
    related: ['Deep Learning', 'NLP'],
    rationale: 'Sequence modeling in Deep Learning or NLP supports audio feature extraction.',
  },
  NLP: {
    related: ['Deep Learning', 'Machine Learning'],
    rationale: 'ML and Deep Learning modeling underpins text processing tasks.',
  },
  'Industrial Robotics': {
    related: ['Embedded C', 'Computer Vision'],
    rationale: 'Embedded control or Computer Vision assists in automated cell integration.',
  },
};

export interface ExtractionRule {
  skillName: string;
  keywords: string[];
  defaultProficiency: number;
  defaultWeight: number;
  defaultCriticality: 'Must-have' | 'Nice-to-have';
}

/**
 * Deterministic keyword-matching dictionary for the demo "Identify Skills from Description" feature.
 */
export const SKILL_EXTRACTION_RULES: ExtractionRule[] = [
  {
    skillName: 'Python',
    keywords: ['python', 'scikit', 'pandas', 'numpy', 'scripting'],
    defaultProficiency: 80,
    defaultWeight: 20,
    defaultCriticality: 'Must-have',
  },
  {
    skillName: 'Machine Learning',
    keywords: ['machine learning', 'ml', 'classification', 'regression', 'clustering', 'predictive'],
    defaultProficiency: 80,
    defaultWeight: 20,
    defaultCriticality: 'Must-have',
  },
  {
    skillName: 'Deep Learning',
    keywords: ['deep learning', 'cnn', 'transformer', 'neural network', 'pytorch', 'tensorflow'],
    defaultProficiency: 80,
    defaultWeight: 20,
    defaultCriticality: 'Must-have',
  },
  {
    skillName: 'Computer Vision',
    keywords: ['computer vision', 'image', 'visual inspection', 'camera', 'object detection', 'defect'],
    defaultProficiency: 80,
    defaultWeight: 20,
    defaultCriticality: 'Must-have',
  },
  {
    skillName: 'OpenCV',
    keywords: ['opencv', 'frame processing', 'image segmentation', 'contour'],
    defaultProficiency: 70,
    defaultWeight: 10,
    defaultCriticality: 'Nice-to-have',
  },
  {
    skillName: 'SQL',
    keywords: ['sql', 'postgres', 'database', 'relational', 'warehouse', 'query'],
    defaultProficiency: 65,
    defaultWeight: 15,
    defaultCriticality: 'Must-have',
  },
  {
    skillName: 'Data Analysis',
    keywords: ['analytics', 'data analysis', 'eda', 'cohort', 'metrics', 'kpi', 'telemetry'],
    defaultProficiency: 75,
    defaultWeight: 15,
    defaultCriticality: 'Must-have',
  },
  {
    skillName: 'Time Series Forecasting',
    keywords: ['forecast', 'time series', 'energy', 'demand', 'load prediction', 'arima'],
    defaultProficiency: 80,
    defaultWeight: 20,
    defaultCriticality: 'Must-have',
  },
  {
    skillName: 'IoT Telemetry',
    keywords: ['iot', 'sensor', 'mqtt', 'smart meter', 'telemetry', 'hardware'],
    defaultProficiency: 75,
    defaultWeight: 20,
    defaultCriticality: 'Must-have',
  },
  {
    skillName: 'React',
    keywords: ['react', 'dashboard', 'frontend', 'web app', 'portal', 'ui'],
    defaultProficiency: 70,
    defaultWeight: 15,
    defaultCriticality: 'Nice-to-have',
  },
  {
    skillName: 'FastAPI',
    keywords: ['fastapi', 'api', 'backend', 'endpoint', 'microservice'],
    defaultProficiency: 70,
    defaultWeight: 15,
    defaultCriticality: 'Nice-to-have',
  },
  {
    skillName: 'NLP',
    keywords: ['nlp', 'text', 'sentiment', 'document', 'language', 'chatbot'],
    defaultProficiency: 75,
    defaultWeight: 20,
    defaultCriticality: 'Must-have',
  },
  {
    skillName: 'Speech Processing',
    keywords: ['voice', 'speech', 'audio', 'asr', 'transcription'],
    defaultProficiency: 75,
    defaultWeight: 20,
    defaultCriticality: 'Must-have',
  },
  {
    skillName: 'Accessibility UX',
    keywords: ['accessibility', 'wcag', 'screen reader', 'assistive', 'inclusive'],
    defaultProficiency: 75,
    defaultWeight: 15,
    defaultCriticality: 'Must-have',
  },
];
