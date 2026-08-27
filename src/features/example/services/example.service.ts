import type { ExampleModel } from '../types/example.types';

const MOCK_EXAMPLES: ExampleModel[] = [
  { id: '1', title: 'Sample item one', description: 'Convention sample. Not backed by a FastAPI endpoint yet.' },
  { id: '2', title: 'Sample item two', description: 'Replace this feature when real domain APIs exist.' },
];

export const getExampleList = async (): Promise<ExampleModel[]> => {
  return MOCK_EXAMPLES;
};

export const getExampleById = async (id: string): Promise<ExampleModel> => {
  const match = MOCK_EXAMPLES.find((item) => item.id === id);
  if (!match) {
    throw new Error('Example not found');
  }
  return match;
};
