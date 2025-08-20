const Header = () => {
  return (
    <div className="grid grid-cols-2 gap-4 px-6 border bottom-1 py-6">
      <div>
        <img
          src="https://cdn.prod.website-files.com/681dfdff4444ca819f7050a2/68227dfdc407523fbe5b56e7_post-labs-logo.svg"
          loading="lazy"
          alt="Post Labs logo"
          className="w-32 h-auto opacity-100 transform translate-y-0 pt-3"
          data-animation="fadeup"
        />
      </div>
      <div className="flex justify-end">
        <p
          className="text-sm md:text-base max-w-lg opacity-100 transform translate-y-0"
          data-animation="fadeup"
        >
          We’re building the backbone of Canadian digital media — a next-gen
          platform that gives creators the tools to thrive.
        </p>
      </div>
    </div>
  );
};

export default Header;
