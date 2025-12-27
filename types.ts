
export interface Photo {
  id: string;
  url: string;
  title: string;
  category: PhotoCategory;
  description?: string;
  aiResult?: AIAnalysisResult;
}

export enum PhotoCategory {
  ALL = 'All',
  PORTRAITS = 'Portraits',
  LANDSCAPES = 'Landscapes',
  STREET = 'Street Photography',
  EVENTS = 'Events'
}

export interface AIAnalysisResult {
  caption: string;
  category: PhotoCategory;
  tags: string[];
  story: string;
  technicalInsights: string;
}
