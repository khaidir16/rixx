"use client";

import { useEffect, useState } from "react";

type Props = { blob: Blob; alt: string; className?: string };

export function BlobImage({ blob, alt, className }: Props) {
  const [url, setUrl] = useState<string>();

  useEffect(() => {
    const next = URL.createObjectURL(blob);
    setUrl(next);
    return () => URL.revokeObjectURL(next);
  }, [blob]);

  return url ? <img className={className} src={url} alt={alt} /> : null;
}
