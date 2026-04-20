'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const NavLinks = ({ item}) => {
    const {href,text}=item
    const pathname=usePathname()
  return (
    <li>
      <Link href={href} className={`${pathname===href&&'border-b p-1'}`}>{text}</Link>
    </li>
  );
};

export default NavLinks;

