import Container from "@/components/shared/UI/Container";
import NoDataFound from "@/components/shared/UI/NoDataFound";
import { blogsData } from "@/data/blog";
import { formatISODateToDayMonthYear } from "@/utils/date";
import { ArrowLeft, Calendar } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import RelatedBlogs from "./_components/RelatedBlogs";

const BlogDetailsPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  const blog = blogsData.find((item) => item.slug === slug);

  if (!blog) {
    return (
      <NoDataFound
        title="Blog not found"
        description={`The blog with the slug: ${slug} is not found right now. Please check back later.`}
      />
    );
  }

  return (
    <section className="py-10">
      <Container>
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumb */}
          <div className="mb-6 2xl:mb-8">
            <Link
              href="/blogs"
              className="flex items-center text-sm 2xl:text-base text-primary transition"
            >
              <ArrowLeft size={16} className="mr-1" /> Back to Blogs
            </Link>
          </div>

          {/* Blog Header */}
          <div className="space-y-4">
            <h1 className="text-2xl md:text-4xl font-semibold text-dark dark:text-white leading-snug">
              {blog.name}
            </h1>

            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-300">
              <span className="flex items-center gap-2">
                <Calendar size={16} />
                {formatISODateToDayMonthYear(blog.createdAt)}
              </span>

              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                {blog.category}
              </span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-4">
              {blog.tags?.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-sm rounded-full border border-primary text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Cover Image */}
          <div className="w-full mt-8">
            <Image
              src={blog.image}
              alt={blog.name}
              width={1024}
              height={600}
              className="rounded-md shadow-[0px_1px_14px_rgba(0,0,0,0.10)] dark:shadow-cardDarkShadow object-cover"
            />
          </div>

          {/* Blog Description */}
          <div className="mt-12 prose prose-lg max-w-none dark:prose-invert prose-headings:text-primary prose-a:text-primary">
            <div
              dangerouslySetInnerHTML={{
                __html: blog.description,
              }}
              className="html-content"
            />
          </div>

          {/* Related Blogs  */}
          <RelatedBlogs />
        </div>
      </Container>
    </section>
  );
};

export default BlogDetailsPage;
