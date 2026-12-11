import Walker from "@/components/ui/Walker";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Profile from "@/components/sections/Profile";
import Work from "@/components/sections/Work";
import Background from "@/components/ui/Background";
import Contact from "@/components/sections/Contact";

export default function Page() {
  return (<><Background /><Navbar /><main id="main" className="pb-32 sm:pb-44"><Hero /><Profile /><Work /><Contact /></main><Walker /></>);
}
