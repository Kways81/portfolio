export interface Skill {
  name: string
  icon: string
  group: 'Languages' | 'Frameworks' | 'Tools'
}

export const skills: Skill[] = [
  // Languages
  { name: 'TypeScript', icon: 'typescript', group: 'Languages' },
  { name: 'JavaScript', icon: 'javascript', group: 'Languages' },
  { name: 'Python', icon: 'python', group: 'Languages' },
  { name: 'HTML', icon: 'html5', group: 'Languages' },
  { name: 'CSS', icon: 'css3', group: 'Languages' },
  // Frameworks
  { name: 'React', icon: 'react', group: 'Frameworks' },
  { name: 'React Native', icon: 'react', group: 'Frameworks' },
  { name: 'Expo', icon: 'expo', group: 'Frameworks' },
  { name: 'PostgreSQL', icon: 'postgresql', group: 'Frameworks' },
  // Tools
  { name: 'Git', icon: 'git', group: 'Tools' },
  { name: 'VS Code', icon: 'vscode', group: 'Tools' },
]
