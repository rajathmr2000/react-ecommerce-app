import React, { useState } from 'react';
import AccordionItem from '../AccordionItem';

const OrderInformation = () => {
  return (
    <div className="mt-8">
      <h3 className="text-xl font-bold mb-4">Order Information</h3>
      <AccordionItem title="Return Policy">
        This is our example return policy which is everything you need to know about our returns.
      </AccordionItem>
      <AccordionItem title="Shipping Options">
        We offer multiple shipping options depending on your location.
      </AccordionItem>
      <AccordionItem title="Shipping Options">
        We offer multiple shipping options depending on your location.
      </AccordionItem>
    </div>
  );
};

export default OrderInformation;
