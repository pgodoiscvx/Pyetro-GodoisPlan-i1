import React from "react";
import { 
  Calculator, 
  Orbit, 
  FlaskConical, 
  Dna, 
  Compass, 
  BookOpen, 
  HelpCircle 
} from "lucide-react";

interface SubjectIconProps {
  name: string;
  className?: string;
}

export const SubjectIcon: React.FC<SubjectIconProps> = ({ name, className }) => {
  switch (name) {
    case "Calculator":
      return <Calculator className={className} />;
    case "Orbit":
      return <Orbit className={className} />;
    case "FlaskConical":
      return <FlaskConical className={className} />;
    case "Dna":
      return <Dna className={className} />;
    case "Compass":
      return <Compass className={className} />;
    case "BookOpen":
      return <BookOpen className={className} />;
    default:
      return <HelpCircle className={className} />;
  }
};
