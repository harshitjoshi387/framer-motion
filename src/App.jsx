import { motion } from 'motion/react';
import React from 'react'

const App = () => {
  return (
    <div>
      <motion.div initial={{opacity:0}} transition={{duration:1,delay:0.6}} animate={{x:500,opacity:1}} className="box"></motion.div>
    </div>
  )
}

export default App
