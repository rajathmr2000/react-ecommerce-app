import { useState } from 'react';

const ImageWithFallback = ({
    src,
    fallbackSrc,
    width = '200px',
    height = '200px',
    alt = ''
}) => {
    const [imgSrc, setImgSrc] = useState(src);

    const handleError = () => {
        setImgSrc(fallbackSrc);
    };

    return (
        <img
            src={imgSrc}
            alt={alt}
            onError={handleError}
            style={{ width, height }}
            className="object-cover rounded shadow"
        />
    );
};

export default ImageWithFallback;
