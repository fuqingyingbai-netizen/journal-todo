export interface TodoItem {
  id: number;
  text: string;
  done: boolean;
  tag: string;
}

export interface TagDef {
  key: string;
  label: string;
}

export interface TodoStats {
  total: number;
  done: number;
  todo: number;
}
