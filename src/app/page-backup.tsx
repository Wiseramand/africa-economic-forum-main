import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronRight, Menu, Play, TrendingUp } from "lucide-react";
import { AfricaIcon } from "@/components/icons/AfricaIcon";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Menu Button */}
            <button className="lg:hidden">
              <Menu className="h-6 w-6" />
            </button>

            {/* Logo */}
            <div className="flex items-center space-x-2">
              <AfricaIcon className="h-8 w-8" />
              <div className="text-center">
                <div className="text-lg font-bold tracking-wide">AFRICA</div>
                <div className="text-sm font-medium">ECONOMIC</div>
                <div className="text-sm font-medium">FORUM</div>
              </div>
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center space-x-4">
              <Button className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-2 rounded-full">
                Join us
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-6 py-2 rounded-full">
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center">
            <div className="lg:w-1/2 mb-10 lg:mb-0">
              <p className="text-sm font-medium text-blue-200 mb-4 tracking-wide">OUR MISSION</p>
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
                We bring together government, businesses and civil society to improve the state of Africa
              </h1>
              <Button className="bg-white/20 hover:bg-white/30 text-white border border-white/30 px-6 py-3 rounded-lg font-medium">
                More about the Forum <ChevronRight className="ml-2 h-4 w-4" />
              </Button>

              {/* Featured News */}
              <div className="mt-12 bg-white/10 rounded-lg p-4 flex items-center space-x-4">
                <div className="w-16 h-16 bg-orange-500 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">African Economic Outlook — September 2025</h3>
                  <p className="text-blue-200 text-sm">10 hours ago</p>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 lg:pl-12">
              <div className="relative">
                <img
                  src="https://wadr.org/wp-content/uploads/2025/06/ECOWAS-meeting.webp"
                  alt="African leaders meeting"
                  className="rounded-lg shadow-2xl w-full"
                />
                <button className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-lg group hover:bg-black/30 transition-colors">
                  <div className="bg-white rounded-full p-4 group-hover:scale-110 transition-transform">
                    <Play className="h-6 w-6 text-blue-600 ml-1" />
                  </div>
                </button>
                <p className="absolute bottom-4 left-4 text-white text-sm bg-black/50 px-3 py-1 rounded">
                  Watch full video
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How we drive impact section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How we drive impact</h2>
            <div className="flex justify-center space-x-8">
              <button className="bg-white text-blue-600 px-6 py-2 rounded-full font-medium">
                Centres
              </button>
              <button className="text-white hover:text-blue-200 px-6 py-2 font-medium">
                Meetings
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white text-gray-900 rounded-lg p-8">
              <p className="text-sm text-gray-600 mb-4 font-medium">ABOUT THE CENTRES</p>
              <h3 className="text-2xl font-bold mb-4">We tackle global challenges through our 11 Centres</h3>
              <p className="text-gray-600 mb-6">
                Our Centre teams convert ambition into focused action through structured initiatives and insight generation.
              </p>
              <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                More about our Centres <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <div className="relative rounded-lg overflow-hidden">
              <img
                src="https://cfo-ea.com/wp-content/uploads/2025/03/NDRT17881-2-1024x768.jpg"
                alt="African business panel discussion"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h4 className="text-xl font-bold">Centre for Advanced Manufacturing and Supply Chains</h4>
              </div>
            </div>

            <div className="relative rounded-lg overflow-hidden">
              <img
                src="https://www.abana.co/wp-content/uploads/2024/12/ADFW-Event-1024x631.jpg"
                alt="Technology conference"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h4 className="text-xl font-bold">Centre for AI Excellence</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spotlight section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Spotlight</h2>
              <p className="text-gray-600">Latest analysis, insights and explainers from across the Forum.</p>
            </div>
            <Button variant="outline" className="border-gray-300">
              More Stories <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <article className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img
                src="https://c8.alamy.com/comp/2XPKFAC/g20-brazil-2024-summit-logo-meeting-room-symbol-of-the-group-of-20-country-leaders-address-issues-related-to-the-global-economy-and-social-justice-2XPKFAC.jpg"
                alt="Economic forum"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <p className="text-sm text-blue-600 font-medium mb-2">JOBS AND THE FUTURE OF WORK</p>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  African Economic Leaders Outlook 2025: Talent strategy amid global disruption
                </h3>
              </div>
            </article>

            <article className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img
                src="https://app.glueup.com/resources/public/images/fixed-width/1200/0e7dd889-8492-46ff-9743-d4ce9c614b14.jpg"
                alt="MICE Summit"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <p className="text-sm text-blue-600 font-medium mb-2">CYBERSECURITY</p>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Cybercrime is borderless. This global bust shows how law enforcement can be too
                </h3>
              </div>
            </article>

            <article className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img
                src="https://africanmediaagency.com/wp-content/uploads/2022/07/MicrosoftTeams-image-2-1024x683.jpg"
                alt="US-Africa Business Summit"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <p className="text-sm text-blue-600 font-medium mb-2">CIRCULAR ECONOMY</p>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  How Africa&apos;s informal waste workers are leading the plastic pollution fight
                </h3>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Discover section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Discover</h2>
              <p className="text-gray-600">Find stories through a selection of our key strategic topics</p>
            </div>
            <Button variant="outline" className="border-gray-300">
              More topics <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-gray-900">Resilience, Peace and Security</h3>
                <Button variant="ghost" className="text-blue-600">
                  View more <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>

              <div className="relative rounded-lg overflow-hidden">
                <img
                  src="https://www.aljazeera.com/wp-content/uploads/2018/03/c2d86cba4038402baf707417ad6e3734_18.jpeg"
                  alt="African Continental Free Trade Area"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="text-sm mb-2">ARTICLES</p>
                  <h4 className="text-xl font-bold">Africa&apos;s peace initiatives preserving the past for the future</h4>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-2">ARTICLES</p>
                  <h5 className="font-semibold text-gray-900">How Africa&apos;s energy revolution can power affordable, reliable electricity for all</h5>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">ARTICLES</p>
                  <h5 className="font-semibold text-gray-900">Innovation meets tradition to transform how Africa prepares for natural disasters</h5>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-gray-900">Nature and Biodiversity</h3>
                <Button variant="ghost" className="text-blue-600">
                  View more <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>

              <div className="relative rounded-lg overflow-hidden">
                <img
                  src="https://media.licdn.com/dms/image/v2/D4E22AQH-xIwwUlDHKA/feedshare-shrink_800/feedshare-shrink_800/0/1730739717036?e=2147483647&v=beta&t=UZY2aXortUrdoYj3CDjKl5JwUrqjc8jMTl0M4i67krY"
                  alt="Business and Economic Outlook for Africa"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="text-sm mb-2">ARTICLES</p>
                  <h4 className="text-xl font-bold">How to create nature-positive urbanism beyond green spaces</h4>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-2">ARTICLES</p>
                  <h5 className="font-semibold text-gray-900">How this African tech company is protecting nature in cities</h5>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">VIDEOS</p>
                  <h5 className="font-semibold text-gray-900">What is a cloudburst? Why are they becoming more dangerous?</h5>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between bg-blue-700 rounded-2xl p-8">
            <div className="flex items-center space-x-6">
              <div className="bg-white rounded-full p-4">
                <AfricaIcon className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Forum Stories newsletter</h3>
                <p className="text-blue-200">
                  Bringing you weekly curated insights and analysis on the global issues that matter.
                </p>
              </div>
            </div>
            <Button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-medium">
              Subscribe today <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className="font-bold text-lg mb-4">About us</h4>
              <ul className="space-y-2 text-blue-200">
                <li><Link href="#" className="hover:text-white">Our mission</Link></li>
                <li><Link href="#" className="hover:text-white">Our Institutional Framework</Link></li>
                <li><Link href="#" className="hover:text-white">History</Link></li>
                <li><Link href="#" className="hover:text-white">Leadership and governance</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">More from the Forum</h4>
              <ul className="space-y-2 text-blue-200">
                <li><Link href="#" className="hover:text-white">Centres</Link></li>
                <li><Link href="#" className="hover:text-white">Meetings</Link></li>
                <li><Link href="#" className="hover:text-white">Stakeholders</Link></li>
                <li><Link href="#" className="hover:text-white">Forum stories</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Engage with us</h4>
              <ul className="space-y-2 text-blue-200">
                <li><Link href="#" className="hover:text-white">Sign in</Link></li>
                <li><Link href="#" className="hover:text-white">Partner with us</Link></li>
                <li><Link href="#" className="hover:text-white">Become a member</Link></li>
                <li><Link href="#" className="hover:text-white">Sign up for our press releases</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Quick links</h4>
              <ul className="space-y-2 text-blue-200">
                <li><Link href="#" className="hover:text-white">Sustainability at the Forum</Link></li>
                <li><Link href="#" className="hover:text-white">Careers</Link></li>
                <li><Link href="#" className="hover:text-white">Contact us</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-blue-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-blue-200 mb-4 md:mb-0">© 2025 Africa Economic Forum</p>
              <div className="flex space-x-6">
                <Link href="#" className="text-blue-200 hover:text-white">Privacy Policy & Terms of Service</Link>
                <Link href="#" className="text-blue-200 hover:text-white">Sitemap</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
