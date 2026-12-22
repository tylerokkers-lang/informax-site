import { BrowserFrame, PhoneFrame } from "@/components/x/Devices";
import ScanPoint from "@/components/x/ScanPoint";

/**
 * Informax Cloud, a Scan Point and a guest's phone in one glance, for the
 * homepage hero. The screens are captures of the application; the plate is
 * drawn. A quiet pulse passes from Cloud to the Scan Point to the phone every
 * 5.5 seconds (static for reduced motion).
 */
export default function HeroProduct() {
  return (
    <div data-testid="hero-product" className="relative mx-auto w-full max-w-[560px] pb-[5%] lg:max-w-none">
      <div className="x-pulse w-[80%] rounded-[14px] md:rounded-[18px] lg:w-[88%]">
        <BrowserFrame
          screens={["deskDirectoryPublished"]}
          aspectClass="aspect-[1415/860] lg:aspect-[1800/1125]"
          imgClassName="max-lg:origin-top-right max-lg:scale-[1.272]"
          compact
          priority
          sizes="(min-width: 1024px) 600px, (min-width: 640px) 570px, 100vw"
        />
      </div>
      <div className="absolute bottom-0 left-[53%] w-[17%] lg:left-[56%] lg:w-[16%]">
        <div className="x-pulse rounded-[12%/9%]" style={{ ["--pulse-delay" as string]: "0.55s" }}>
          <ScanPoint place="Coffee Table" sub="Guest directory" finish="navy" />
        </div>
      </div>
      <div className="absolute bottom-0 right-0 w-[25%] lg:w-[24%]">
        <div className="x-pulse rounded-[15%/7%]" style={{ ["--pulse-delay" as string]: "1.1s" }}>
          <PhoneFrame screens={["guestDirectoryAfter"]} priority sizes="(min-width: 1024px) 170px, (min-width: 640px) 140px, 90px" />
        </div>
      </div>
    </div>
  );
}
