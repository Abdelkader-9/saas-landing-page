
import { Plus } from "lucide-react"
import FaqsCard from "./FaqsCard"



const Faqs = () => {
  return (
    <section className="py-20">
        <div className="container mx-auto  ">
                  <div className="flex items-center justify-center gap-2 border border-lime-400 text-lime-400 rounded-full  uppercase text-sm  py-1 mb-2 max-w-40">
                    <Plus className="w-4 h-4" />
                    <span >Faqs</span>
                    </div>
            <FaqsCard/>
        </div>
    </section>
  )
}

export default Faqs