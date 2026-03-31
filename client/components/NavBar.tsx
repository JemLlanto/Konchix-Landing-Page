import { nav_menu } from "@/utils/style.helper";
import { Dispatch, RefObject, SetStateAction } from "react";
import { motion } from "framer-motion";
interface Props {
  scrollToSection: (section: RefObject<HTMLElement | null>) => void;
  refs: {
    homeRef: RefObject<HTMLElement | null>;
    hoursRef: RefObject<HTMLElement | null>;
    locationRef: RefObject<HTMLElement | null>;
    reviewsRef: RefObject<HTMLElement | null>;
  };
  setPin: Dispatch<SetStateAction<string>>;
  verifyPin: () => void;
}
export default function NavBar({
  scrollToSection,
  refs,
  setPin,
  verifyPin,
}: Props) {
  return (
    <motion.nav
      className="fixed top-0 left-0 w-full min-h-15 bg-(--background) shadow flex justify-between items-center p-2 px-25 z-50"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.3,
        ease: "easeInOut",
      }}
    >
      <h4
        className="text-(--main_text) cursor-pointer"
        onClick={() => {
          scrollToSection(refs.homeRef);
          verifyPin();
        }}
      >
        KONCHIX
      </h4>
      <div>
        <ul className="flex justify-center items-center gap-15">
          <li>
            <p
              className={nav_menu}
              onClick={() => {
                scrollToSection(refs.homeRef);
                setPin((prev) => prev + 1);
              }}
            >
              Home
            </p>
          </li>
          <li>
            <p
              className={nav_menu}
              onClick={() => {
                scrollToSection(refs.hoursRef);
                setPin((prev) => prev + 2);
              }}
            >
              Opening Hours
            </p>
          </li>

          <li>
            <p
              className={nav_menu}
              onClick={() => {
                scrollToSection(refs.reviewsRef);
                setPin((prev) => prev + 3);
              }}
            >
              Reviews
            </p>
          </li>
          <li>
            <p
              className={nav_menu}
              onClick={() => {
                scrollToSection(refs.locationRef);
                setPin((prev) => prev + 4);
              }}
            >
              About Us
            </p>
          </li>
        </ul>
      </div>
    </motion.nav>
  );
}
