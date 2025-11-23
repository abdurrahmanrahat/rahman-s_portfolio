"use client";

import NoDataFound from "@/components/shared/UI/NoDataFound";
import { blogsCategoriesData, blogsData } from "@/data/blog";
import { TBlog } from "@/types/blog";
import { useState } from "react";
import BlogCard from "../../_components/Blogs/BlogCard";

const BlogLists = () => {
  const [selected, setSelected] = useState("All");

  const filteredBlogs =
    selected === "All"
      ? blogsData
      : blogsData.filter((b) => b.category === selected);

  return (
    <>
      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-2 md:gap-3 my-8">
        {[{ name: "All" }, ...blogsCategoriesData].map((category, index) => (
          <button
            key={index}
            className={`px-4 py-1.5 md:px-5 md:py-2 2xl:px-6 2xl:py-2.5 border border-gray-100 dark:border-gray-800 hover:bg-primary text-sm 2xl:text-base hover:text-dark rounded-full transition-all duration-300 [word-spacing:2px] md:[word-spacing:4px] cursor-pointer ${
              selected === category.name ? "text-dark bg-primary" : ""
            }`}
            onClick={() => setSelected(category.name)}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Blog Cards */}
      <div>
        {filteredBlogs.length === 0 ? (
          <NoDataFound
            title="Blogs not Found!"
            description="Try filtering another category or please check back later for new blogs."
          />
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-4">
            {filteredBlogs.map((blog: TBlog, index: number) => (
              <BlogCard key={index} blog={blog} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default BlogLists;
