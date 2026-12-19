export type Info = {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
};

export type CharactersResponse = {
  info: Info;
  results: Character[];
};

export type Character = {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
};

export type SearchFormProps = {
  initialSearch: string;
  onSearch: (value: string) => void;
};
