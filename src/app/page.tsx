import Script from "next/script";
import oliviaHtml from "@/lib/oliviaHtml";
import SmoothScroll from "@/components/smooth-scroll";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <main dangerouslySetInnerHTML={{ __html: oliviaHtml }} />
      <Script src="/olivia-assets/jquery-3.5.1.min.dc5e7f18c8.js" strategy="afterInteractive" />
      <Script src="/olivia-assets/webflow.schunk.e0c428ff9737f919.js" strategy="afterInteractive" />
      <Script src="/olivia-assets/webflow.schunk.f7b4cb93ec77e1dd.js" strategy="afterInteractive" />
      <Script src="/olivia-assets/webflow.f45d4674.e420cb7f53577e4c.js" strategy="afterInteractive" />
      <Script src="/olivia-assets/gsap.min.js" strategy="afterInteractive" />
      <Script src="/olivia-assets/ScrollTrigger.min.js" strategy="afterInteractive" />
      <Script src="/olivia-assets/SplitText.min.js" strategy="afterInteractive" />
    </>
  );
}
