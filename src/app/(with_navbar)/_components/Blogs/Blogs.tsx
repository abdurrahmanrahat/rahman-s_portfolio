import Container from "@/components/shared/UI/Container";
import SectionTitle from "@/components/shared/UI/SectionTitle";
import BlogLists from "./BlogLists";

const Blogs = () => {
  return (
    <div className="my-14 md:my-20">
      <Container>
        <SectionTitle title="Blogs" />

        <BlogLists />
      </Container>
    </div>
  );
};

export default Blogs;
