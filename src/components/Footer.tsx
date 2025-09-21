const Footer = () => {
  return (
    <footer className="w-full border-t bg-card/30 mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-center md:text-left">
            <p className="text-sm text-muted-foreground">
              © 2024 TaxCal - Income Tax Calculator & Payment Portal. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Copyrights Aravindan VG
            </p>
          </div>
          
          <div className="flex items-center space-x-6">
            <a 
              href="/privacy" 
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy Policy
            </a>
            <a 
              href="/terms" 
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Terms of Service
            </a>
            <a 
              href="/contact" 
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;