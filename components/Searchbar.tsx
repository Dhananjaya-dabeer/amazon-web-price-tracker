"use client";
import { SearchParamsContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime";
import React, { FormEvent, useState } from "react";

const isValidAmazonProductURl = (url: string) => {
  try {
    const parsedURL = new URL(url);
    const hostname = parsedURL.hostname;
    if (
      hostname.includes("amazon.in") ||
      hostname.includes("amazon") ||
      hostname.endsWith("amazon")
    ) {
      return true;
    } else return false;
  } catch (error) {
    return false;
  }
};
const Searchbar = () => {
  const [serachPrompt, setSearcPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const isValidLink = isValidAmazonProductURl(serachPrompt);
    if (!isValidLink) {
      return alert("Pleae provide a valid amazon link");
    }
    try {
      setIsLoading(true);
      // Scrape the prodcut page
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <form className="flex flex-wrap gap-4 mt-12" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter Product link"
        className="searchbar-input"
        value={serachPrompt}
        onChange={(e) => setSearcPrompt(e.target.value)}
      />
      <button
        type="submit"
        className="searchbar-btn"
        disabled={isLoading || serachPrompt === ""}
      >
        {isLoading ? "Searching" : "Search"}
      </button>
    </form>
  );
};

export default Searchbar;
