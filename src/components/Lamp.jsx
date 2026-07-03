import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Login from "./Login";
import "../styles/lamp.css";

export default function Lamp() {
  const [lightOn, setLightOn] = useState(true);

  const toggleLight = () => {
    setLightOn(!lightOn);
  };

  return (
    <div className="container">
      {/* LEFT SIDE */}
      <div className="left">
        <div className="lamp">

          {/* Wire */}
          <div className="wire"></div>

          {/* Rope */}
          <motion.div
            className="rope"
            whileTap={{ y: 18 }}
            transition={{ type: "spring", stiffness: 250 }}
            onClick={toggleLight}
          >
            <div className="rope-ball"></div>
          </motion.div>

          {/* Lamp Shade */}
          <div className="shade"></div>

          {/* Bulb */}
          <motion.div
            className="bulb"
            animate={{
              opacity: lightOn ? 1 : 0.2,
              boxShadow: lightOn
                ? "0 0 20px #ffd84d,0 0 40px #ffd84d,0 0 80px rgba(255,220,120,.8)"
                : "none",
            }}
            transition={{ duration: 0.3 }}
          />

          {/* Light Beam */}
          <AnimatePresence>
            {lightOn && (
              <motion.div
                className="light"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="right">
        <motion.div
          animate={{
            opacity: lightOn ? 1 : 0,
            scale: lightOn ? 1 : 0.96,
            filter: lightOn ? "blur(0px)" : "blur(3px)",
          }}
          transition={{ duration: 0.4 }}
        >
          <Login />
        </motion.div>
      </div>
    </div>
  );
}