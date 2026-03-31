import Image from "next/image";
import Logo from "@/public/LOGO.png";
import BG from "@/public/bg.jpg";
import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface Props {
  web_data: {
    hero_head_line: string;
    hero_sub_head_line: string;
  };
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeInOut" as const,
    },
  },
};

export default function Hero({ web_data }: Props) {
  return (
    <div className="relative h-dvh snap-center flex justify-around items-center">
      <Image
        className="absolute left-0 w-full z-[-1] bg-blend-multiply opacity-10"
        src={BG}
        alt="Background"
      />
      <motion.div
        className="w-120"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false }}
      >
        <motion.h2 className="font-bold" variants={itemVariants}>
          {web_data.hero_head_line}
        </motion.h2>
        <motion.h5 variants={itemVariants}>
          {web_data.hero_sub_head_line}
        </motion.h5>
        <motion.div className="w-full" variants={itemVariants}>
          <button className="w-full bg-(--primary) hover:bg-(--primary_hover) rounded-md shadow-md text-neutral-50 flex justify-center items-center gap-5 transition duration-300 ease-in-out p-2 px-5 cursor-pointer">
            <h4>About Us</h4>
            <ArrowRight className="size-7" />
          </button>
        </motion.div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5, ease: "easeInOut" }}
        viewport={{ once: false }}
      >
        <Image className="size-85" src={Logo} alt="Konchix Logo" />
      </motion.div>
    </div>
  );
}
