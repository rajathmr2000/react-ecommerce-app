import React from 'react'

export default function RelatedColumn({ title, links }) {
  return (
        <div>
            {/* Column Title */}
            <h3 className="font-bold text-gray-800 mb-4">{title}</h3>
            {/* List of links */}
            <ul>
                {links.map((link, index) => (
                    <li key={index} className="mb-2">
                        <a href={link.url} className="text-gray-600 hover:text-gray-900 hover:underline">
                            {link.text}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}
