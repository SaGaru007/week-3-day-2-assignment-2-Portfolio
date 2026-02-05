export default function Footer() {
  return (
    <footer className="bg-black py-10">
      <div className="flex justify-center space-x-8 text-gray-400 text-sm">
        
        <a
          href="https://wa.me/919353240072"
          target="_blank"
          rel="noreferrer"
          className="hover:text-green-400 transition"
        >
          WhatsApp
        </a>

        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noreferrer"
          className="hover:text-pink-400 transition"
        >
          Instagram
        </a>

        <a
          href="https://www.linkedin.com/in/sagar-m-h-ba29322a6"
          target="_blank"
          rel="noreferrer"
          className="hover:text-blue-400 transition"
        >
          LinkedIn
        </a>

        <a
          href="https://github.com/SaGaru007"
          target="_blank"
          rel="noreferrer"
          className="hover:text-gray-200 transition"
        >
          GitHub
        </a>

      </div>
    </footer>
  );
}
