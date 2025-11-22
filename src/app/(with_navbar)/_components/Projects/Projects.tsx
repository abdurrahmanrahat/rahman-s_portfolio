import Container from "@/components/shared/UI/Container";
import SectionTitle from "@/components/shared/UI/SectionTitle";
import ProjectLists from "./ProjectLists";

const Projects = () => {
  return (
    <div className="my-14 md:my-20">
      <Container>
        <SectionTitle title="Projects" />

        <ProjectLists />
      </Container>
    </div>
  );
};

export default Projects;
