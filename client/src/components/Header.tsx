import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { Bolt, Menu, X } from "lucide-react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 glassmorphism border-b border-border/20">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3" data-testid="link-home">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center neon-glow">
              <Bolt className="text-primary-foreground text-lg" />
            </div>
            <span className="text-2xl font-bold gradient-text">BlodFx</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors duration-200" data-testid="nav-home">
              Home
            </Link>
            <Link href="#blog" className="text-foreground hover:text-primary transition-colors duration-200" data-testid="nav-blog">
              Blog
            </Link>
            <Link href="#" className="text-foreground hover:text-primary transition-colors duration-200" data-testid="nav-tools">
              Tools
            </Link>
            <Link href="#" className="text-foreground hover:text-primary transition-colors duration-200" data-testid="nav-courses">
              Courses
            </Link>
            <Link href="#" className="text-foreground hover:text-primary transition-colors duration-200" data-testid="nav-about">
              About
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/login">
              <Button variant="ghost" className="text-foreground hover:text-primary" data-testid="button-login">
                Login
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-primary text-primary-foreground px-6 py-2 hover:bg-primary/80 neon-glow" data-testid="button-signup">
                Sign Up
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-foreground"
            onClick={toggleMobileMenu}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/20" data-testid="mobile-menu">
            <div className="flex flex-col space-y-4">
              <Link href="/" className="text-foreground hover:text-primary transition-colors duration-200" data-testid="mobile-nav-home">
                Home
              </Link>
              <Link href="#blog" className="text-foreground hover:text-primary transition-colors duration-200" data-testid="mobile-nav-blog">
                Blog
              </Link>
              <Link href="#" className="text-foreground hover:text-primary transition-colors duration-200" data-testid="mobile-nav-tools">
                Tools
              </Link>
              <Link href="#" className="text-foreground hover:text-primary transition-colors duration-200" data-testid="mobile-nav-courses">
                Courses
              </Link>
              <Link href="#" className="text-foreground hover:text-primary transition-colors duration-200" data-testid="mobile-nav-about">
                About
              </Link>
              <div className="flex space-x-4 pt-4">
                <Link href="/login">
                  <Button variant="ghost" className="text-foreground hover:text-primary" data-testid="mobile-button-login">
                    Login
                  </Button>
                </Link>
                <Link href="/register">
                  <Button className="bg-primary text-primary-foreground px-6 py-2 hover:bg-primary/80 neon-glow" data-testid="mobile-button-signup">
                    Sign Up
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
