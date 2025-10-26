"use client";
import figma from"@/public/images/figma-logo.svg"
import notion from"@/public/images/notion-logo.svg"
import slack from"@/public/images/slack-logo.svg"
import relume from"@/public/images/relume-logo.svg"
import framer from"@/public/images/framer-logo.svg"
import github from"@/public/images/github-logo.svg"
import IntegrationCololms from "./IntegrationCololms";
import Tag from "./Tag";
import { motion } from "motion/react";
const integrations = [
    { name: "Figma", icon: figma, description: "Figma is a collaborative interface design tool." },
    { name: "Notion", icon: notion, description: "Notion is an all-in-one workspace for notes and docs." },
    { name: "Slack", icon: slack, description: "Slack is a powerful team communication platform." },
    { name: "Relume", icon: relume, description: "Relume is a no-code website builder and design system." },
    { name: "Framer", icon: framer, description: "Framer is a professional website prototyping tool." },
    { name: "GitHub", icon: github, description: "GitHub is the leading platform for code collaboration." },
];
export type integrations = typeof integrations;
const Integrations = () => {
  return (
    <section className="py-15 overflow-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-2 items-center lg:gap-16">
        <div>
          <Tag className="w-[25%]">integrations</Tag>
            <h2 className="text-6xl font-medium mt-6">
            Plays well with {""}
            <span className="text-lime-400">others</span>
          </h2>
          <p className="text-white/50 mt-4 text-lg">
            Lauers seamlessly connects with your favorite too 
            it easy to plug into any workflow and collaboraters 
            platform.
          </p>
      </div>
          <div className="h-[400px] lg:h-[800px] mt-8 lg:mt-0 overflow-hidden grid md:grid-cols-2 gap-4 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]"  >
             <motion.div animate={{ y:"-50%", }} transition={{ duration:10, ease:"linear", repeat:Infinity, }}>
              <IntegrationCololms integrations={integrations}/>
              </motion.div>
              <motion.div animate={{ y:"50%", }} transition={{ duration:7, ease:"linear", repeat:Infinity, }}>
                 <IntegrationCololms integrations={integrations.slice().reverse()} className="hidden md:flex"/>
              </motion.div>
          </div>
      </div>
      </div>
    </section>
  )
}

export default Integrations