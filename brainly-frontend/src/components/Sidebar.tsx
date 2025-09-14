

import { TwitterIcon } from "../icons/TwitterIcon";
import { YoutubeIcon } from "../icons/YoutubeIcon";
import { SidebarItem } from "./Sidebaritem";

export function Sidebar() {
  return (
    <div className="h-screen bg-white border-r w-72 fixed left-0 top-0 pl-4">
      {/* Brand */}
      <div className="flex text-2xl font-bold py-4">
        Brainly
      </div>

      {/* Sidebar items */}
      <div className="pt-4 space-y-2">
        <SidebarItem text="Twitter" icon={<TwitterIcon />} />
        <SidebarItem text="YouTube" icon={<YoutubeIcon />} />
      </div>
    </div>
  );
}
