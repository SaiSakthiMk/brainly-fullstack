import { ShareIcon } from "../icons/ShareIcon";

interface CardProps{
    title: string;
    link:string;
    type:"twitter" | "youtube";
}

export function Card({title,link,type}:CardProps){
        return <div>
            <div className=" p-8 bg-white rounded-md border-gray-200 max-w-96 border">
              <div className="flex justify-between">
                <div className="flex items-center text-md">
                    <div className="text-gray-500 pr-2">
                        <ShareIcon />
                    </div>
                    {title}
                    Project Ideas
                </div>
                <div className="flex items-center">
                    <div className="pr-2 texr-gray-500">
                        <a href= {link} target="_blank">

                        <ShareIcon />
                        </a>
                    </div>
                    <div className="text-gray-500">
                        <ShareIcon />

                    </div>

                </div>

              </div>
                <div className="pt-4">
                {type === "youtube" && <iframe className="w-full" src="https://www.youtube.com/embed/MD4W_e3dJPs?si=Rc5gbNZSfeJBjdTl" 
              title="YouTube video player" frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
               referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>}
              
                {type === "twitter" &&  <blockquote className="twitter-tweet">
                    <a href={link.replace("x.com","twitter.com")}></a>
                </blockquote> 
                }
              
                </div>
            </div>
        </div>
}