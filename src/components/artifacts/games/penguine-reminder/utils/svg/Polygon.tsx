import React from "react";

const SvgIcon = ({ fill = "#000", width = 26, height = 21, glow = false, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill="none"
    viewBox="0 0 46 41"
  >
    <g filter={glow ? "url(#glowFilter)" : "url(#filter0_d_126_4691)"}>
      <path fill={fill} d="M23.184 32.367 4.838.591H41.53z"></path>
      <path stroke="#000" d="m40.664 1.091-17.48 30.276L5.704 1.091z"></path>
    </g>
    <defs>
      <filter
        id="filter0_d_126_4691"
        width="44.691"
        height="39.775"
        x="0.838"
        y="0.592"
        colorInterpolationFilters="sRGB"
        filterUnits="userSpaceOnUse"
      >
        <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        ></feColorMatrix>
        <feOffset dy="4"></feOffset>
        <feGaussianBlur stdDeviation="2"></feGaussianBlur>
        <feComposite in2="hardAlpha" operator="out"></feComposite>
        <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"></feColorMatrix>
        <feBlend
          in2="BackgroundImageFix"
          result="effect1_dropShadow_126_4691"
        ></feBlend>
        <feBlend
          in="SourceGraphic"
          in2="effect1_dropShadow_126_4691"
          result="shape"
        ></feBlend>
      </filter>
      <filter id="glowFilter" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="10" result="coloredBlur"></feGaussianBlur>
        <feMerge>
          <feMergeNode in="coloredBlur"></feMergeNode>
          <feMergeNode in="SourceGraphic"></feMergeNode>
        </feMerge>
      </filter>
    </defs>
  </svg>
);

export default SvgIcon;
