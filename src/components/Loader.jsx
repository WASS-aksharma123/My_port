import { motion } from "framer-motion"
import { profile } from "../data/portfolio"
import logo from "/logo.png"

export default function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
    >
      <div className="flex flex-col items-center gap-6">
       <img src={logo} alt="Frontend Developer" className="h-16 w-16 rounded-lg" />

        <div className="h-1 w-40 overflow-hidden rounded-full bg-muted">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1, ease: "easeInOut", repeat: Infinity }}
            className="h-full w-1/2 rounded-full bg-primary"
          />
        </div>

        <p className="font-mono text-xs text-muted-foreground">Loading portfolio…</p>
      </div>
    </motion.div>
  )
}
