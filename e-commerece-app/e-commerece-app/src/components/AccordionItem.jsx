import { useState } from "react";

const AccordionItem = ({ title, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b">
      <button role="buttonclick" className="w-full flex justify-between py-3 font-medium" onClick={() => setOpen(!open)}>
        {title}
        <span>{open ? '-' : '+'}</span>
      </button>
      {open && <div className="pb-3 text-sm text-gray-600">{children}</div>}
    </div>
  );
};

export default AccordionItem;