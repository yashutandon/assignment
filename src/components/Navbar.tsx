"use client"; 
import { cn } from "@/lib/utils";
import { GraduationCap, Plus, Grid } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MdSchool } from "react-icons/md";

const Navigation = () => {
  const pathname = usePathname();

  const navItems = [
    { path: "/", label: "Home", icon: GraduationCap },
    { path: "/AddSchool", label: "Add School", icon: Plus },
    { path: "/ShowSchool", label: "View Schools", icon: Grid },
  ];

  return (
    <nav className="bg-card border-b shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="flex items-center space-x-2 text-xl font-bold text-primary"
          >
             <MdSchool className="h-8 w-8 text-teal-500" />
            <span>SchoolHub</span>
          </Link>

          <div className="flex space-x-6">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                href={path}
                className={cn(
                  "flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  pathname === path
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                )}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
