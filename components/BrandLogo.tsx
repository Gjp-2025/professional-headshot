"use client";

// CURSOR: 改动：将 next/image 重命名为 NextImage；原因：避免与全局 Image 构造函数同名冲突
import NextImage from "next/image";
import { useEffect, useMemo, useState } from "react";

type BrandLogoProps = {
  // 目标显示尺寸（正方形），单位 px
  size?: number;
  // 背景去除阈值（0-255），越大越容易将浅色视作背景
  backgroundThreshold?: number;
  // 源图片路径
  src?: string;
  // 替代文本
  alt?: string;
};

export default function BrandLogo({
  size = 48,
  backgroundThreshold = 245,
  src = "/phai-logo.png.png",
  alt = "PHAI logo",
}: BrandLogoProps) {
  const [processedSrc, setProcessedSrc] = useState<string | null>(null);

  const dimensions = useMemo(() => ({ width: size, height: size }), [size]);

  useEffect(() => {
    let cancelled = false;

    // CURSOR: 改动：使用 window.Image 构造原生图片对象；原因：修复与 next/image 冲突导致的构造错误
    const image = new window.Image();
    image.crossOrigin = "anonymous";
    image.src = src;
    image.onload = () => {
      if (cancelled) return;
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      ctx.drawImage(image, 0, 0);
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;

      // 将接近白色的像素设为透明
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const isNearWhite = r >= backgroundThreshold && g >= backgroundThreshold && b >= backgroundThreshold;
        if (isNearWhite) {
          data[i + 3] = 0; // alpha 设为 0（透明）
        }
      }
      ctx.putImageData(imgData, 0, 0);
      try {
        const url = canvas.toDataURL("image/png");
        setProcessedSrc(url);
      } catch {
        // 如果 toDataURL 失败，则退回原图
        setProcessedSrc(src);
      }
    };

    image.onerror = () => {
      if (cancelled) return;
      setProcessedSrc(src);
    };

    return () => {
      cancelled = true;
    };
  }, [src, backgroundThreshold]);

  return (
    // CURSOR: 改动：使用 NextImage 组件渲染；原因：与上方导入名称一致
    <NextImage
      // 使用处理后的透明 PNG（或在失败时回退为原图）
      src={processedSrc || src}
      alt={alt}
      width={dimensions.width}
      height={dimensions.height}
      quality={100}
      priority
      sizes={`(max-width: 768px) ${Math.max(32, Math.round(size * 0.75))}px, ${size}px`}
      className="select-none bg-transparent object-contain"
      style={{ imageRendering: "crisp-edges" }}
    />
  );
}


