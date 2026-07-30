const Footer = () => {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant">
      <div className="w-full py-lg px-md flex flex-col md:flex-row justify-between items-center max-w-container-max mx-auto gap-md">
        <div className="font-headline-md text-headline-md text-primary font-bold">UrbanNexus</div>

        <div className="flex flex-wrap justify-center gap-md">
          <a href="#" className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors">
            Terms of Service
          </a>
          <a href="#" className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors">
            Help Center
          </a>
          <a href="#" className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors">
            Contact Support
          </a>
        </div>

        <div className="font-label-sm text-label-sm text-secondary">
          © 2024 UrbanNexus Society Management. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
