import React from 'react'
import RelatedColumn from './RelatedColumn'
import { useContent } from '../../context/ContentContext';

export default function RelatedSection() {

  const { relatedContent } = useContent();
  
  return (
        <section className="py-12">
            <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="border-t border-gray-400 pt-12 flex lg:justify-end">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:pr-64">
                        {relatedContent.map((column, index) => (
                            <RelatedColumn key={`${index}_id`} title={column.title} links={column.links} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
