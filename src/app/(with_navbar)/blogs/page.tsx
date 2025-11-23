import Container from "@/components/shared/UI/Container";
import BlogLists from "./_components/BlogLists";

const BlogsPage = async () => {
  return (
    <div className="my-14 md:my-20">
      <Container>
        <BlogLists />
      </Container>
    </div>
  );
};

export default BlogsPage;
