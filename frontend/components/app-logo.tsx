import Image from "next/image";
import Logo from "@/assets/app-logo.png";

export default function AppLogo() {
  return (
    <div className="flex items-center gap-2">
        <Image
        src={Logo}
        width={30}
        height={30}
        alt="app logo"
        />
        <span className="font-bold text-lg hidden sm:inline">Company Logo</span>
    </div>
  )
}