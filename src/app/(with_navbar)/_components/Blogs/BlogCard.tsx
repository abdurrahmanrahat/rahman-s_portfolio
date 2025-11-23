import { TBlog } from "@/types/blog";
import { formatISODateToDayMonthYear } from "@/utils/date";
import { stripHtml, truncateText } from "@/utils/html-string";
import Image from "next/image";
import Link from "next/link";

const BlogCard = ({
  blog,
  isFromDetailsPage = false,
}: {
  blog: TBlog;
  isFromDetailsPage?: boolean;
}) => {
  return (
    <div
      className="shadow-[0px_1px_14px_rgba(0,0,0,0.10)] dark:shadow-cardDarkShadow overflow-hidden 
        bg-white-shed dark:bg-dark-shed 
        "
    >
      {/* Image */}
      <Link href={`/blogs/${blog.slug}`}>
        <div
          className={`relative w-full ${
            isFromDetailsPage ? "h-48" : "h-48 md:h-[200px] lg:h-60"
          } overflow-hidden`}
        >
          <Image
            src={blog.image}
            alt={blog.name}
            fill
            className="object-cover"
          />

          {/* Date Badge */}
          <span
            className="
            absolute top-4 left-0 
            bg-primary text-black 
            px-3 py-2 rounded-e-full text-sm font-semibold
          "
          >
            {formatISODateToDayMonthYear(blog?.createdAt)}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5">
        <Link href={`/blogs/${blog.slug}`}>
          <h3 className="text-lg xl:text-xl font-semibold hover:text-primary transition-all duration-300 leading-6">
            {blog.name}
          </h3>
        </Link>

        <Link href={`/blogs/${blog.slug}`}>
          <p className="text-sm 2xl:text-base text-gray-600 dark:text-gray-400 mt-3">
            {truncateText(stripHtml(blog.description), 130)}
          </p>
        </Link>
      </div>
    </div>
  );
};

export default BlogCard;
