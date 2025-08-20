const Contacts = () => {
  return (
    <div>
      {/* for investors */}
      <div className="py-14 lg:py-24 px-8 flex flex-col gap-7 lg:gap-10 border bottom-1">
        <div>
          <h2 className="text-4xl lg:text-8xl">For Investors</h2>
        </div>
        <div className="flex flex-col gap-3 font-normal text-base text-black lg:pr-[50%]">
          <p>
            We’re raising capital to scale fast. If you’re an investor who
            believes in the future of independent Canadian media, we’d love to
            speak with you
          </p>
          <p className="font-medium">
            <a
              href="mailto:invest@postlabs.com"
              className="underline hover:no-underline hover:decoration-1"
            >
              invest@postlabs.com
            </a>
          </p>
        </div>
      </div>

      {/* For builders */}
      <div className="py-14 lg:py-24 px-8 flex flex-col gap-7 lg:gap-10 lg:pl-[52%]">
        <div>
          <h2 className="text-4xl lg:text-8xl">For Builders</h2>
        </div>
        <div className="flex flex-col gap-3 font-normal text-base text-black ">
          <p>
            We’re hiring. If you’re passionate about media, technology, and the
            future of Canada’s digital ecosystem, come build with us. We’re
            always looking for great people. Check out our jobs page for current
            opportunities.
          </p>
          <p className="font-medium">
            <a
              href="mailto:careers@postlabs.com"
              className="underline hover:no-underline hover:decoration-1"
            >
              careers@postlabs.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
