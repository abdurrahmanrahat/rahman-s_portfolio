"use client";

import Container from "@/components/shared/UI/Container";
import SectionTitle from "@/components/shared/UI/SectionTitle";
import { experiencesData } from "@/data/experience";
import { VerticalTimeline } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import ExperienceCard from "./ExperienceCard";

const Experiences = () => {
  return (
    <div className="my-14 md:my-20">
      <Container>
        <SectionTitle title="Experiences" />

        {/* experiences */}
        <div className="mt-8 overflow-hidden">
          <VerticalTimeline lineColor="var(--color-primary)">
            {experiencesData.map((item, index) => (
              <ExperienceCard key={index} item={item} />
            ))}
          </VerticalTimeline>
        </div>
      </Container>
    </div>
  );
};

export default Experiences;
