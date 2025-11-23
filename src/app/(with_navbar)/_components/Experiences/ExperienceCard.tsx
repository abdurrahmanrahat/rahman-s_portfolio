import { TExperience } from "@/types/experience";
import {
  Code,
  Code2,
  Database,
  ExternalLink,
  Globe,
  Server,
} from "lucide-react";
import { VerticalTimelineElement } from "react-vertical-timeline-component";

const getIcon = (type: string) => {
  switch (type) {
    case "frontend":
      return <Globe />;
    case "backend":
      return <Server />;
    case "fullstack":
      return <Code />;
    case "database":
      return <Database />;
    default:
      return <Code2 />;
  }
};

const ExperienceCard = ({ item }: { item: TExperience }) => {
  return (
    <VerticalTimelineElement
      date={item.date}
      icon={getIcon(item.icon)}
      iconStyle={{
        background: "var(--color-primary)",
        color: "var(--color-dark)",
      }}
      contentStyle={{
        background: "var(--card-bg)",
        color: "var(--card-text)",
        border: "1px solid var(--card-border)",
        boxShadow: "var(--card-shadow)",
        borderRadius: "10px",
      }}
      contentArrowStyle={{
        borderRight: "7px solid var(--card-bg)",
      }}
      textClassName="timeline-text"
      className=""
    >
      <h3 className="text-xl font-bold">{item.role}</h3>

      <h4 className="text-gray-600 dark:text-gray-300">{item.company}</h4>

      <p className="mt-2 text-gray-700 dark:text-gray-400">
        {item.description}
      </p>

      {item.demo && (
        <a
          href={item.demo}
          target="_blank"
          className="text-sm md:text-base inline-flex items-center gap-2 mt-4 px-3 md:px-4 py-1.5 md:py-2 bg-primary text-dark font-semibold rounded-md 
                     hover:opacity-90 transition"
        >
          <ExternalLink className="w-4 h-4 md:w-5 md:h-5" /> View
          <span className="hidden md:block">Demo</span>
        </a>
      )}
    </VerticalTimelineElement>
  );
};

export default ExperienceCard;
