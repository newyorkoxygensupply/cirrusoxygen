import Link from "next/link";
import { SUPPORT_PHONE_HREF } from "@/lib/nav";

/** Fixed action bar on phones, where the floating concierge button is hidden. */
export function MobileBar() {
  return (
    <nav className="mbar" aria-label="Quick actions">
      <Link href="/oxygen">Shop</Link>
      <a href={SUPPORT_PHONE_HREF}>Call</a>
      <Link className="go" href="/concierge">
        Concierge
      </Link>
    </nav>
  );
}
