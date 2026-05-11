export interface Project {
  name: string
  description: string
  tags: string[]
  github?: string
  live?: string
}

export const projects: Project[] = [
  {
    name: 'Wordle',
    description: 'A browser-based Wordle clone where players guess a hidden five-letter word in six attempts with colour-coded feedback.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/Kways81/wordle',
  },
  {
    name: 'Hangman',
    description: 'A classic Hangman word-guessing game playable in the browser, with progressive hangman drawing and letter tracking.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/Kways81/Hangman',
  },
]
