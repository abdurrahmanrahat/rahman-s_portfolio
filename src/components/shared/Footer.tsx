const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="py-5 text-center text-sm 2xl:text-base text-gray-700 dark:text-gray-300">
      © {year} Abdur Rahman Rahat — All rights reserved.
    </footer>
  );
};

export default Footer;
