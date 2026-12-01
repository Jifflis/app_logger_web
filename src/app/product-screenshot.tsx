import { getImageProps } from "next/image";

const screenshots = {
  overview: {
    title: "Project overview",
    alt: "App Logger project overview showing device, log, and error totals and a platform breakdown",
    desktop: { width: 1650, height: 1125 },
    mobile: { width: 720, height: 1170 },
  },
  logs: {
    title: "Device activity timeline",
    alt: "App Logger device activity timeline showing sample checkout logs with severity, timestamps, and messages",
    desktop: { width: 1920, height: 960 },
    mobile: { width: 630, height: 930 },
  },
} as const;

export default function ProductScreenshot({
  screen,
}: {
  screen: keyof typeof screenshots;
}) {
  const screenshot = screenshots[screen];
  const desktopSrc = `/screenshots/${screen}.webp`;
  const { props: desktop } = getImageProps({
    ...screenshot.desktop,
    src: desktopSrc,
    alt: screenshot.alt,
    unoptimized: true,
    fetchPriority: screen === "overview" ? "high" : undefined,
    loading: screen === "overview" ? "eager" : "lazy",
  });
  const { props: mobile } = getImageProps({
    ...screenshot.mobile,
    src: `/screenshots/${screen}-mobile.webp`,
    alt: screenshot.alt,
    unoptimized: true,
  });

  return (
    <figure className="product-screenshot">
      <a href={desktopSrc} aria-label={`Open full-size ${screenshot.title.toLowerCase()} screenshot`}>
        <picture>
          <source media="(max-width: 600px)" srcSet={mobile.src} width={mobile.width} height={mobile.height} />
          <img {...desktop} alt={screenshot.alt} />
        </picture>
      </a>
      <figcaption>{screenshot.title} · Sample data</figcaption>
    </figure>
  );
}
