import Image from "next/image"
import { integrations } from "./Integrations";
import { twMerge } from "tailwind-merge";
const IntegrationCololms = (props:{
    integrations:integrations;
    className?:String;
}) => {
    const {integrations}=props;
  return (
                <div className={twMerge("flex flex-col gap-4 pb-4", )}>
                  {integrations.map((integration=>(
                    <div key={integration.name}
                    className="bg-neutral-900 border border-white/10 rounded-3xl p-6 "
                    >
                      <div className="flex justify-center ">
                        <Image
                        src={integration.icon}
                        alt={`${integration.name} icon-image`}
                        className="size-24"
                          width={96}
                          height={96}
                        />
                      </div>
                      <h3 className="text-3xl text-center mt-6">
                        {integration.name}
                      </h3>
                      <p className="text-center text-white/50 mt-2">
                        {integration.description}
                      </p>
                    </div>
                  ))) }
                </div>
  )
}

export default IntegrationCololms