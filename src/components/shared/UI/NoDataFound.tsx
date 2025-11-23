const NoDataFound = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => {
  return (
    <div
      className="w-full py-16 md:py-24 flex flex-col items-center justify-center 
                    bg-white-shed dark:bg-dark-shed rounded-xl 
                    border border-border dark:border-border text-center"
    >
      <p className="text-xl xl:text-2xl 2xl:text-3xl font-semibold text-text dark:text-white">
        {title}
      </p>
      <p className="text-gray-600 dark:text-gray-400 text-sm xl:text-base 2xl:text-lg mt-1">
        {description}
      </p>
    </div>
  );
};

export default NoDataFound;
