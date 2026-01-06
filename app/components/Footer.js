import {
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      className="
        w-full
        bg-pinkLight/90 backdrop-blur-md
        text-white
        px-10 py-5
        flex flex-col md:flex-row
        items-center justify-between
        gap-4
      "
    >
      {/* Left Text */}
      <p className="text-sm">
        © 2025 Swizal Janice Dsouza · Built using React
      </p>

      {/* Social Icons */}
      <div className="flex gap-6 text-xl">
        {/* Email */}
        <a
          href="mailto:swizaljanice100@gmail.com"
          aria-label="Email"
          className="hover:text-pinkButton transition"
        >
          <FaEnvelope />
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/Swizaljanice"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="hover:text-pinkButton transition"
        >
          <FaGithub />
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/_swizal_/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="hover:text-pinkButton transition"
        >
          <FaInstagram />
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/swizal"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="hover:text-pinkButton transition"
        >
          <FaLinkedin />
        </a>
      </div>
    </footer>
  );
}
