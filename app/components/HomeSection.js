export default function HomeSection() {
  return (
    <section
  id="home"
  className="
    relative
    min-h-[calc(100vh-64px)]
    flex items-center justify-center
    text-center
    px-4 sm:px-6 md:px-10
    overflow-hidden
  "
>

   
      <div className="absolute w-[500px] h-[500px] bg-pinkLight rounded-full blur-3xl opacity-50 -top-20 -left-20 animate-floatSlow" />
      <div className="absolute w-[400px] h-[400px] bg-pinkButton rounded-full blur-3xl opacity-30 -bottom-20 -right-20 animate-floatSlow delay-500" />

    
      <div className="relative max-w-3xl animate-homeFade">
    
        <p className="text-lg text-pinkDark mb-4 animate-slideUp delay-100">
          Welcome to My Portfolio
        </p>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
          Hi, I’m{" "}
          <span className="text-pinkButton drop-shadow-md">
            Swizal Janice Dsouza
          </span>
        </h1>

        
        <h2 className="text-xl sm:text-2xl md:text-3xl font-light">

          Web Developer
        </h2>

       
        <p className="mt-6 text-base sm:text-lg leading-relaxed">

          Passionate about technology and building practical solutions through
          code. Always eager to learn, explore new tools, and take on real-world
          challenges. This portfolio highlights key projects and skills developed
          along the way.
        </p>

        <div className="mt-10 animate-slideUp delay-500">
          <a
            href="/resume.pdf"
            download
            className="
              relative inline-block
              bg-pinkButton text-white
              px-10 py-4
              rounded-full
              font-medium
              transition-all duration-300
              hover:scale-110
              hover:shadow-xl hover:shadow-pink-300
              overflow-hidden
            "
          >
            <span className="relative z-10">Download My Resume</span>

           <span
              className="
                absolute inset-0
                bg-white/20
                -translate-x-full
                hover:translate-x-0
                transition-transform duration-700
              "
            />
          </a>
        </div>
      </div>
    </section>
  );
}
