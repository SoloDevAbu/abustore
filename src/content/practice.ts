export type PracticeFile = {
  file: string
  filename: string
  content: string
}

export const jsonPractice = {
  original: { file: 'original.json', filename: 'original.json', content: '{\n  "id": 9007199254740993,\n  "account": { "status": "pending", "tier": "standard" }\n}' },
  revised: { file: 'revised.json', filename: 'revised.json', content: '{\n  "account": { "tier": "standard", "status": "active" },\n  "id": 9007199254740993\n}' },
} as const

export const textPractice = {
  match: { file: 'notes.txt', filename: 'notes.txt', content: 'The sample phrase is copper lighthouse.\n' },
  control: { file: 'filename-only.txt', filename: 'copper lighthouse.txt', content: 'This file is the filename-only control.\n' },
} as const

export function practicePath(articleSlug: string, file: PracticeFile) {
  return '/samples/' + articleSlug + '/' + file.file
}
