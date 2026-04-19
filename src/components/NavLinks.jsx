import Link from "next/link";
import React from "react";

const NavLinks = ({ item}) => {
    const {href,text}=item
  return (
    <li>
      <Link href={href}>{text}</Link>
    </li>
  );
};

export default NavLinks;

