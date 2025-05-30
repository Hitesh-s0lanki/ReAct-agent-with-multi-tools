export type SearchInfo = {
  stages: string[];
  query: string;
  urls: string[];
};

export type Message = {
  id: number;
  content: string;
  isUser: boolean;
  type: string;
  isLoading?: boolean;
  searchInfo?: SearchInfo;
};
