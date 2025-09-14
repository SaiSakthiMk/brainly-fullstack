import React, { useState } from 'react';

// Assuming you have these components/icons
import { CrossIcon } from "../icons/CrossIcon";
import { Button } from "./Button";

interface InputProps {
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder: string;
    value: string;
}

function Input({ onChange, placeholder, value }: InputProps) {
    return (
        <div>
            <input 
                placeholder={placeholder} 
                type="text" 
                className="p-4 py-2 border rounded m-2 w-full"
                onChange={onChange}
                value={value}
            />
        </div>
    );
}

interface CreateContentModelProps {
    open: boolean;
    onClose: () => void;
}

export function CreateContentModel({ open, onClose }: CreateContentModelProps) {
    const [title, setTitle] = useState('');
    const [link, setLink] = useState('');

    if (!open) return null; // early return if modal is closed

    return (
        <div className="w-screen h-screen fixed top-0 left-0 flex justify-center items-center">
            {/* Overlay */}
            <div 
                className="absolute inset-0 bg-slate-500 opacity-60"
                onClick={onClose} // click outside to close
            ></div>

            {/* Modal content */}
            <div className="bg-white p-6 rounded-md z-10 relative w-[400px] shadow-lg">
                {/* Close button */}
                <div className="flex justify-end">
                    <button onClick={onClose} className="p-1 hover:opacity-70">
                        <CrossIcon />
                    </button>
                </div>

                {/* Inputs */}
                <div className="mt-2">
                    <Input 
                        placeholder="Title" 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    <Input 
                        placeholder="Link" 
                        value={link}
                        onChange={(e) => setLink(e.target.value)}
                    />
                </div>

                {/* Submit Button */}
                <div className="mt-4">
                    <Button 
                        variant="primary" 
                        text="Submit" 
                        onClick={() => {
                            console.log({ title, link });
                            onClose();
                        }}
                    />
                </div>
            </div>
        </div>
    );
}
