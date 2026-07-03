export interface SkillGroup {
  code: string;
  label: string;
  items: string[];
}

export const SKILLS: SkillGroup[] = [
  {
    code: "LANG",
    label: "Languages",
    items: ["Python", "C++", "C", "TypeScript", "JavaScript", "SQL"],
  },
  {
    code: "FRAME",
    label: "Frameworks",
    items: ["React.js", "Next.js", "Node.js", "Express", "Flask", "FastAPI", "Redux"],
  },
  {
    code: "ML",
    label: "ML & Libraries",
    items: ["TensorFlow", "PyTorch", "scikit-learn", "Pandas", "NumPy", "OpenCV"],
  },
  {
    code: "TOOLS",
    label: "Developer Tools",
    items: ["Git", "Docker", "VS Code", "Postman", "Jupyter", "Vercel"],
  },
];
