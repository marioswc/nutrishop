function Footer() {
  return (
    <footer className="bg-header text-main py-4 border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-between gap-2 sm:gap-0 sm:flex-row px-4 sm:px-6 text-help">
        <p>
          <small className="text-xs">
            &copy; {new Date().getFullYear()} NutriShop. All rights reserved.
          </small>
        </p>

        <p>
          <small className="text-xs">
            Developed by{" "}
            <a
              href="https://www.mariosdev.me"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors duration-300"
            >
              <strong>Marios</strong>
            </a>
          </small>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
