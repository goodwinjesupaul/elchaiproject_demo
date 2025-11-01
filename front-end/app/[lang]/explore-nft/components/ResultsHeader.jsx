"use client";
import React from "react";

const ResultsHeader = ({ total, onSortChange, sort, activeChips = [], onClearChip, onClearAll }) => {
  return (
    <div className="flex flex-col gap-3 mb-5">
      <div className="flex items-center gap-3 text-white">
        <div className="text-sm opacity-70">{total ?? 0} results</div>
        <div className="ml-auto flex items-center gap-2">
          <label className="text-sm opacity-70">Sort</label>
          <select
            value={sort}
            onChange={(e) => onSortChange?.(e.target.value)}
            className="bg-[#262626] text-white text-sm rounded-md px-2 py-1 border border-[#3a3a3a]"
          >
            <option value="recent">Recently listed</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>
      {activeChips.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {activeChips.map((chip) => (
            <button
              key={chip}
              onClick={() => onClearChip?.(chip)}
              className="text-xs text-white bg-[#333] rounded-full px-3 py-1 border border-[#444] hover:bg-[#3a3a3a]"
            >
              {chip} ×
            </button>
          ))}
          <button onClick={onClearAll} className="text-xs text-[#B27AFF] ml-2">Clear all</button>
        </div>
      )}
    </div>
  );
};

export default ResultsHeader;


