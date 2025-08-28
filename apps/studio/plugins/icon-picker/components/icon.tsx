import React from "react";
import type { IconName } from "../types/icon.types";
import { CustomIcons, LucideIcons } from "../utils/icon-imports";

interface IconProps {
  icon: IconName;
  width?: number;
  height?: number;
}

export function Icon({ icon, width = 24, height = 24 }: IconProps) {
  const customIcon = (CustomIcons as Record<string, any>)[icon];
  const lucideIcon = (LucideIcons as Record<string, any>)[icon];

  if (customIcon) {
    return (
      <img
        src={customIcon}
        width={width}
        height={height}
        alt={icon}
        style={{ objectFit: "contain" }}
      />
    );
  }

  if (lucideIcon) {
    return React.createElement(lucideIcon, { width, height, color: "#000" });
  }

  return <span style={{ color: "#bbb", fontSize: width }}>{icon}</span>;
}
