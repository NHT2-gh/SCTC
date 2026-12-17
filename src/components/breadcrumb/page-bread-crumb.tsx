"use client";
import React from "react";
import CustomLink from "@/components/ui/links/Link";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

interface BreadcrumbProps {
  pageTitle: string;
  links?: { href?: string; label: string }[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ pageTitle, links }) => {
  const route = useRouter();
  return (
    <div className="flex flex-wrap items-center gap-3 mb-4">
      {links && (
        <button
          onClick={() => route.back()}
          className="size-10 flex items-center justify-center hover:bg-neutral-100 rounded-full"
        >
          <ChevronLeft className="text-neutral-700" />
        </button>
      )}

      <h2
        className="text-xl grow font-semibold text-gray-800 dark:text-white/90"
        x-text="pageName"
      >
        {pageTitle}
      </h2>

      {links && (
        <nav className="justify-self-end">
          <ol className="flex items-center gap-1.5">
            <li className="inline-flex items-center gap-1.5 text-sm">
              <CustomLink className="" href="/" variant="colored" color="info">
                Trang chủ
              </CustomLink>
              <svg
                className="stroke-current text-gray-500 dark:text-gray-400"
                width="17"
                height="16"
                viewBox="0 0 17 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.0765 12.667L10.2432 8.50033L6.0765 4.33366"
                  stroke=""
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </li>

            {links?.map((link) => (
              <li key={link.label} className="group flex items-center gap-1.5">
                {link.href ? (
                  <CustomLink
                    className=""
                    href={link.href}
                    variant="colored"
                    color="info"
                  >
                    {link.label}
                  </CustomLink>
                ) : (
                  <span className="text-sm text-gray-800 dark:text-white/90">
                    {link.label}
                  </span>
                )}

                <svg
                  className="stroke-current text-gray-500 dark:text-gray-400 group-last:hidden"
                  width="17"
                  height="16"
                  viewBox="0 0 17 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6.0765 12.667L10.2432 8.50033L6.0765 4.33366"
                    stroke=""
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </div>
  );
};

export default Breadcrumb;
