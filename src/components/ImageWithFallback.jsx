import { useEffect, useState } from "react";

import placeholder from "../assets/images/image-placeholder.svg";
import { getImageUrl, normalizeImageUrl } from "../utils/imageUrl";

function ImageWithFallback({ source, alt, local = false, ...props }) {
  const imageUrl = local
    ? source
    : source && typeof source === "object"
      ? getImageUrl(source)
      : normalizeImageUrl(source);
  const [failedUrl, setFailedUrl] = useState("");

  useEffect(() => {
    setFailedUrl("");
  }, [imageUrl]);

  return (
    <img
      {...props}
      src={failedUrl === imageUrl || !imageUrl ? placeholder : imageUrl}
      alt={alt}
      onError={() => {
        if (imageUrl) setFailedUrl(imageUrl);
      }}
    />
  );
}

export default ImageWithFallback;
