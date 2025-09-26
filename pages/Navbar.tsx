import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";

type Props = {};

const Navbar = (props: Props) => {
  return (
    <nav className="w-full p-4 border-b ">
      <div className="flex justify-between items-center">
        <h1 className="font-bold text-xl">Lets Build Finance App</h1>
        <ul className="flex items-center gap-4">
          <Button asChild>
            <Link href={"/signin"}>Sign In</Link>
          </Button>
          <Button asChild>
            <Link href={"/signup"}>Sign Up</Link>
          </Button>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
