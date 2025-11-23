import BlogCard from "@/app/(with_navbar)/_components/Blogs/BlogCard";
import { blogsData } from "@/data/blog";
import { TBlog } from "@/types/blog";

const RelatedBlogs = () => {
  return (
    <div className="mt-12">
      <h2 className="text-2xl md:text-3xl xl:text-3xl font-bold mb-5">
        Related Blogs
      </h2>

      {/* Project Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-4">
        {blogsData.slice(0, 3).map((blog: TBlog, index) => (
          <BlogCard key={index} blog={blog} isFromDetailsPage={true} />
        ))}
      </div>
    </div>
  );
};

export default RelatedBlogs;
