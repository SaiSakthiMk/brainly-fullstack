
import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { CreateContentModel } from "./CreateContentModel";
import { Button } from "./Button";
import { PlusIcon } from "../icons/PlusIcon";
import { ShareIcon } from "../icons/ShareIcon";
import { Card } from "./Card";

export function Dashboard() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div>
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="p-4 ml-72 min-h-screen bg-gray-100">
        {/* Modal */}
        <CreateContentModel 
          open={modalOpen} 
          onClose={() => setModalOpen(false)} 
        />

        {/* Top buttons */}
        <div className="flex justify-end gap-4 mb-6">
          <Button
            variant="primary"
            text="Add content"
            StartIcon={<PlusIcon />}
            onClick={() => setModalOpen(true)}
          />
          <Button
            variant="secondary"
            text="Share brain"
            StartIcon={<ShareIcon />}
          />
        </div>

        {/* Cards */}
        <div className="flex gap-4 flex-wrap">
          <Card 
            type="twitter" 
            link="https://x.com/kirat_tv/status/1633685473821425666" 
            title="First tweet" 
          />
          <Card 
            type="youtube" 
            link="https://www.youtube.com/watch?v=003qsxihXqY" 
            title="First video" 
          />
        </div>
      </div>
    </div>
  );
}


