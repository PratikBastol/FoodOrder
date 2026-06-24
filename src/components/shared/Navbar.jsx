import logo from "../../assets/logo.png";
import { GiHamburgerMenu } from "react-icons/gi";
import { CiSearch } from "react-icons/ci";
import Button from "./Button";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-sm w-full flex h-16 px-14 justify-between items-center">
      <div className="flex gap-2 items-center">
        <img src={logo} alt="logo" className="h-8" />
        <span
          style={{ fontFamily: "Fredoka One, cursive" }}
          className="text-2xl text-white"
        >
          FoodApp
        </span>
      </div>
      <div className="flex gap-4 items-center">
        <div className="hidden md:flex items-center border border-white/50 rounded-full px-3 py-1 gap-2">
          <CiSearch className="text-white text-xl" />
          <input
            type="text"
            placeholder="Search food..."
            className="outline-none text-sm p-1.5 bg-transparent text-white placeholder-white/70"
          />
        </div>

        <Button variant="outlineWhite">Login</Button>
        <GiHamburgerMenu className="text-2xl cursor-pointer md:hidden text-white" />
      </div>
    </nav>
  );
}
