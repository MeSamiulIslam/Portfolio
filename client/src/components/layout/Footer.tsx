import { portfolioData } from "@/data/portfolio";
import { Code2, Github, Linkedin, Heart } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { socials, name } = portfolioData.hero;

  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
              <Code2 className="h-5 w-5" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              Samiul<span className="text-primary">.dev</span>
            </span>
          </div>

          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500 mx-1" />
            <span>in React & Tailwind</span>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href={socials.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href={socials.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <div className="mt-8 text-center text-sm text-muted-foreground/60 border-t border-border/50 pt-8">
          &copy; {currentYear} {name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
