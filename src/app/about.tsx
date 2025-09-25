"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Home, Users, Calendar, Search, Info, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import "./about.css";

export default function About() {
  return (
    <main className="min-h-screen bg-white flex">
      {/* Left Navigation Menu */}
      <nav className="left-nav">
        {/* Logo at the top */}
        <div className="flex items-center justify-center mb-8">
          <Link href="/">
            <Image
              src="/Logo.png"
              alt="Africa Economic Forum Logo"
              width={120}
              height={120}
              priority
              style={{ objectFit: "contain" }}
            />
          </Link>
        </div>
        <Link href="/" className="flex items-center space-x-2 hover:bg-blue-800 px-3 py-2 rounded">
          <Home className="h-5 w-5" />
          <span>Home</span>
        </Link>
        <Link href="/about" className="flex items-center space-x-2 hover:bg-blue-800 px-3 py-2 rounded font-bold">
          <Info className="h-5 w-5" />
          <span>About</span>
        </Link>
        <Link href="/center" className="flex items-center space-x-2 hover:bg-blue-800 px-3 py-2 rounded">
          <Users className="h-5 w-5" />
          <span>Center</span>
        </Link>
        <Link href="/meeting" className="flex items-center space-x-2 hover:bg-blue-800 px-3 py-2 rounded">
          <Calendar className="h-5 w-5" />
          <span>Meeting</span>
        </Link>
        <Link href="/discover" className="flex items-center space-x-2 hover:bg-blue-800 px-3 py-2 rounded">
          <Search className="h-5 w-5" />
          <span>Discover</span>
        </Link>
        <Link href="/contact" className="flex items-center space-x-2 hover:bg-blue-800 px-3 py-2 rounded">
          <Mail className="h-5 w-5" />
          <span>Contact</span>
        </Link>
      </nav>

      {/* Main Content */}
      <div className="flex-1">
        <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8">
          <div className="container mx-auto px-4 flex items-center">
            <Link href="/" className="mr-4 flex items-center hover:underline">
              <ChevronLeft className="h-5 w-5 mr-1" />
              Back
            </Link>
            <h1 className="text-3xl font-bold">About Africa Economic Forum</h1>
          </div>
        </header>
        <section className="container mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold mb-6">Our Mission</h2>
          <p className="mb-6 text-gray-700">
            The Africa Economic Forum brings together government, businesses, and civil society to improve the state of Africa.
            We focus on sustainable economic growth, innovation, and collaboration across the continent, tackling key challenges and driving positive change.
          </p>
          <h2 className="text-2xl font-bold mb-6">What We Do</h2>
          <ul className="list-disc pl-6 mb-6 text-gray-700">
            <li>Host annual summits and meetings for leaders and stakeholders</li>
            <li>Support entrepreneurship, digital transformation, and financial inclusion</li>
            <li>Promote sustainable development and green energy investment</li>
            <li>Publish research, reports, and insights on Africa’s economic outlook</li>
            <li>Connect organizations and individuals for impactful partnerships</li>
          </ul>
          <h2 className="text-2xl font-bold mb-6">Get Involved</h2>
          <p className="mb-6 text-gray-700">
            Join us as a member, partner, or contributor to help shape Africa’s future.
            Explore our Centres, attend meetings, and stay informed with our newsletter.
          </p>
          <Link href="/" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700">
            Back to Home
          </Link>
        </section>
      </div>
    </main>
  );
}