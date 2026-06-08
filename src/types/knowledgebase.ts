export interface Knowledge {
  text: string;
  fileTextIcon?: boolean;
  badge?: string;
}

export interface KnowledgeItems {
  id: number;
  title: string;
  knowledgeList: Knowledge[];
}