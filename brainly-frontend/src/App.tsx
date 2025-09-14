import { useState } from "react";
import { Button } from "./components/Button";
import { Card } from "./components/Card";
import { CreateContentModel } from "./components/CreateContentModel";
import { PlusIcon } from "./icons/PlusIcon";
import { ShareIcon } from "./icons/ShareIcon";
import { Dashboard } from "./components/dashboard";

function App() {
  const [modalOpen, setModalOpen] = useState(false);
   // default closed
  
   <Dashboard />
  return (
    <div className="p-4">
      {/* Modal */}
      <CreateContentModel 
        open={modalOpen} 
        onClose={() => setModalOpen(false)} 
      />

      {/* Buttons */}
      <div className="flex justify-end gap-4 mb-4">
        <Button 
          variant="secondary" 
          text="Share brain" 
          StartIcon={<ShareIcon />} 
        />
        <Button 
          variant="primary" 
          text="Add content" 
          StartIcon={<PlusIcon />} 
          onClick={() => setModalOpen(true)} // open modal
        />
      </div>

      {/* Cards */}
      <div className="flex gap-4 flex-wrap">
        <Card 
          type="twitter" 
          link="https://x.com/ash1sh0kumar/status/1966514153029570906?ref_src=twsrc%5Etfw%7Ctwcamp%5Etweetembed%7Ctwterm%5E1966514153029570906%7Ctwgr%5E99e01c309916e7d124cd917e5fabfac52d128e5c%7Ctwcon%5Es1_c10&ref_url=https%3A%2F%2Fpublish.twitter.com%2F%3Furl%3Dhttps%3A%2F%2Ftwitter.com%2Fash1sh0kumar%2Fstatus%2F1966514153029570906" 
          title="First tweet"
        />
        <Card 
          type="youtube" 
          link="https://youtu.be/MD4W_e3dJPs?feature=shared" 
          title="First video"
        />
      </div>
    </div>
  );
}

export default App;
