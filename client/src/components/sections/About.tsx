import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function About() {
  const { summary, experience } = portfolioData.about;

  return (
    <section id="about" className="py-20 md:py-32 bg-secondary/30">
      <div className="container px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">About Me</h2>
            <div className="h-1 w-20 bg-primary mx-auto rounded-full mb-8" />
            <p className="text-lg text-muted-foreground leading-relaxed">
              {summary}
            </p>
          </div>

          <div className="space-y-8">
            <h3 className="text-2xl font-bold font-display mb-6 flex items-center gap-3">
              <span className="w-8 h-1 bg-primary rounded-full" />
              Experience
            </h3>
            
            <div className="relative border-l-2 border-primary/20 ml-3 space-y-12 pb-4">
              {experience.map((job, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="pl-8 relative"
                >
                  <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-primary border-4 border-background" />
                  
                  <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-2">
                        <div>
                          <h4 className="text-xl font-bold text-foreground">{job.role}</h4>
                          <p className="text-primary font-medium">{job.company}</p>
                        </div>
                        <Badge variant="secondary" className="w-fit">{job.period}</Badge>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {job.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
