import { Code2, Coffee, Database } from "lucide-react";
import {
  SiBootstrap,
  SiCss,
  SiDjango,
  SiDotnet,
  SiGithub,
  SiHtml5,
  SiLaravel,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";

export const skills = [
  { name: "HTML", percent: 90, color: "#E34F26", Icon: SiHtml5 },
  { name: "CSS", percent: 80, color: "#1572B6", Icon: SiCss },
  { name: "Bootstrap", percent: 70, color: "#7952B3", Icon: SiBootstrap },
  { name: "Tailwind CSS", percent: 85, color: "#06B6D4", Icon: SiTailwindcss },
  { name: "React", percent: 70, color: "#61DAFB", Icon: SiReact },
  { name: "Django", percent: 70, color: "#44B78B", Icon: SiDjango },
  { name: "GitHub", percent: 89, color: "#FFFFFF", Icon: SiGithub },
  { name: "Database", percent: 80, color: "#60A5FA", Icon: Database },
  { name: "PHP / Laravel", percent: 40, color: "#FF2D20", Icon: SiLaravel },
  { name: "C#", percent: 10, color: "#68217A", Icon: Code2 },
  { name: ".NET", percent: 10, color: "#512BD4", Icon: SiDotnet },
  { name: "Java", percent: 10, color: "#007396", Icon: Coffee },
];
