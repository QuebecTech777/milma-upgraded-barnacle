"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import React from "react";

export function Breadcrumbs() {
  const pathname = usePathname();
  
  // Don't show breadcrumbs on the home page
  if (pathname === "/") return null;

  // Split pathname into segments and remove empty strings
  const segments = pathname.split("/").filter(Boolean);

  return (
    <nav aria-label="Breadcrumb" className="bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 overflow-x-auto">
        <ol className="flex items-center space-x-2 text-sm text-slate-500 whitespace-nowrap min-w-max">
          <li>
            <Link href="/" className="hover:text-blue-600 transition-colors flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded p-0.5">
              <Home className="h-4 w-4" />
              <span className="sr-only">Home</span>
            </Link>
          </li>
          {segments.map((segment, index) => {
            const isLast = index === segments.length - 1;
            const href = `/${segments.slice(0, index + 1).join("/")}`;
            
            // Format segment string: replace hyphens with spaces and capitalize
            const title = segment.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());

            return (
              <React.Fragment key={href}>
                <li aria-hidden="true" className="text-slate-400">
                  <ChevronRight className="h-4 w-4" />
                </li>
                <li>
                  {isLast ? (
                    <span className="font-medium text-slate-900" aria-current="page">
                      {title}
                    </span>
                  ) : (
                    <Link href={href} className="hover:text-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded p-0.5">
                      {title}
                    </Link>
                  )}
                </li>
              </React.Fragment>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
