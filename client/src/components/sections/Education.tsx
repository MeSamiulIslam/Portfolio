import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Award, BookOpen } from "lucide-react";

export function Education() {
  const { education, certifications, publications } = portfolioData;

  return (
    <section id="education" className="py-20 md:py-32">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Education Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-display font-bold mb-8 flex items-center gap-3">
              <GraduationCap className="w-8 h-8 text-primary" />
              Education
            </h2>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <Card key={index} className="border-border/50 bg-card/50">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold">{edu.degree}</h3>
                      <span className="text-sm font-medium text-muted-foreground bg-secondary px-2 py-1 rounded">
                        {edu.year}
                      </span>
                    </div>
                    <p className="text-primary font-medium mb-1">{edu.institution}</p>
                    <p className="text-sm text-muted-foreground font-semibold">Result: {edu.result}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-12">
               <h2 className="text-3xl font-display font-bold mb-8 flex items-center gap-3">
                <BookOpen className="w-8 h-8 text-primary" />
                Publications
              </h2>
              {publications.map((pub, index) => (
                <Card key={index} className="border-border/50 bg-card/50">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold mb-2">{pub.title}</h3>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-primary font-medium">{pub.journal}</span>
                      <span className="text-muted-foreground">{pub.date}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>

          {/* Certifications Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-3xl font-display font-bold mb-8 flex items-center gap-3">
              <Award className="w-8 h-8 text-primary" />
              Certifications
            </h2>
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-xl border border-border/50 bg-card/30 hover:bg-card hover:shadow-sm transition-all"
                >
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="font-medium text-foreground">{cert}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
