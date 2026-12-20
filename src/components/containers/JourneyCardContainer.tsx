import JourneyCard from "../cards/JourneyCard";

const milestones = [
  {
    timeRange: "December 2026",
    label: "B.S. in Computer Science",
    subLabel: "San José State University",
    desc: "Developed a foundation in software engineering, databases, operating systems, computer science, and practical application development.",
  },
  {
    timeRange: "January 2026 – April 2026",
    label: "Software Engineering Intern",
    subLabel: "IDX Exchange",
    desc: "Worked on a full-stack property search application, including frontend development, backend APIs, database integration, testing, and deployment.",
  },
  {
    timeRange: "May 2024",
    label: "Associate Degree for Transfer",
    subLabel: "Evergreen Valley College",
    desc: "Academic foundation in mathematics, programming, analytical thinking, and computer science.",
  },
];

export default function JourneyCardContainer() {
  return (
    <ol className="relative ml-2 space-y-6 border-l border-primary/40 pl-7">
      {milestones.map((milestone) => (
        <li key={milestone.label} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[35px] top-8 h-3.5 w-3.5 rounded-full border-2 border-primary bg-black shadow-[0_0_12px_rgba(34,211,238,0.4)]"
          />

          <JourneyCard {...milestone} />
        </li>
      ))}
    </ol>
  );
}
