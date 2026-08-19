"use client";

import React from "react";
import type { SectionProps } from "../../../types/section";

export default function PropertySearch1({ data = {} }: SectionProps) {
  const title = data.title || "Ask Our Agents";
  const desc = data.desc || "Fill in the form below and one of our agents will contact you soon";

  return (
    <section className="relative z-30 -mt-24 pt-8 pb-2 md:pt-12 md:pb-4">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="bg-white rounded-xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] p-8 md:p-12 w-full mx-auto border border-gray-100">
          <div className="text-center mb-10">
            <h2 className="text-[28px] font-extrabold uppercase tracking-wide mb-4 text-[#101820]">{title}</h2>
            <div className="w-10 h-[3px] bg-[#0a8296] mx-auto mb-5" />
            <p className="text-gray-500 text-[15px]">{desc}</p>
          </div>

          <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7">
            <div className="space-y-2.5">
              <label className="text-[14px] font-bold text-[#101820]">Interested In</label>
              <select className="w-full text-[14.5px] text-gray-500 border border-gray-200 bg-white shadow-sm h-[46px] rounded-md px-3">
                <option value="">Select</option>
                <option value="buy">Buying</option>
                <option value="sell">Selling</option>
                <option value="rent">Renting</option>
              </select>
            </div>

            <div className="space-y-2.5">
              <label className="text-[14px] font-bold text-[#101820]">Location</label>
              <input type="text" placeholder="Enter location" className="w-full text-[14.5px] text-gray-500 border border-gray-200 bg-white shadow-sm h-[46px] rounded-md px-3 placeholder:text-gray-400" />
            </div>

            <div className="space-y-2.5">
              <label className="text-[14px] font-bold text-[#101820]">Property Type</label>
              <select className="w-full text-[14.5px] text-gray-500 border border-gray-200 bg-white shadow-sm h-[46px] rounded-md px-3">
                <option value="">Select type</option>
                <option value="house">House</option>
                <option value="apartment">Apartment</option>
                <option value="villa">Villa</option>
              </select>
            </div>

            <div className="space-y-2.5">
              <label className="text-[14px] font-bold text-[#101820]">Price Range</label>
              <select className="w-full text-[14.5px] text-gray-500 border border-gray-200 bg-white shadow-sm h-[46px] rounded-md px-3">
                <option value="">Min - Max</option>
                <option value="1M">Up to $1M</option>
                <option value="2M">Up to $2M</option>
                <option value="5M">Up to $5M</option>
              </select>
            </div>

            <div className="space-y-2.5">
              <label className="text-[14px] font-bold text-[#101820]">Name</label>
              <input type="text" placeholder="Your name" className="w-full text-[14.5px] text-gray-500 border border-gray-200 bg-white shadow-sm h-[46px] rounded-md px-3 placeholder:text-gray-400" />
            </div>

            <div className="space-y-2.5">
              <label className="text-[14px] font-bold text-[#101820]">Email</label>
              <input type="email" placeholder="Your email" className="w-full text-[14.5px] text-gray-500 border border-gray-200 bg-white shadow-sm h-[46px] rounded-md px-3 placeholder:text-gray-400" />
            </div>

            <div className="space-y-2.5">
              <label className="text-[14px] font-bold text-[#101820]">Phone</label>
              <input type="tel" placeholder="Your phone" className="w-full text-[14.5px] text-gray-500 border border-gray-200 bg-white shadow-sm h-[46px] rounded-md px-3 placeholder:text-gray-400" />
            </div>

            <div className="space-y-2.5">
              <label className="text-[14px] font-bold text-[#101820]">Additional Info</label>
              <input type="text" placeholder="Any additional info" className="w-full text-[14.5px] text-gray-500 border border-gray-200 bg-white shadow-sm h-[46px] rounded-md px-3 placeholder:text-gray-400" />
            </div>

            <div className="lg:col-span-4 flex justify-center mt-8">
              <button type="submit" className="bg-[#0a8296] hover:bg-[#076473] w-full max-w-[220px] h-[46px] text-[14px] rounded uppercase font-bold tracking-wider text-white shadow-md transition-colors">
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
