import React from "react";
import { IconPicker } from "../../plugins/icon-picker/components/icon-picker";
import { Icon } from "../../plugins/icon-picker/components/icon";
import type { IconName } from "../../plugins/icon-picker/types/icon.types";

export const iconComponentFragment = `
  ...,
  icon
`;

export default {
  title: "Icon Component",
  type: "object",
  name: "iconComponent",
  fields: [
    {
      type: "string",
      name: "icon",
      title: "Icon",
      components: {
        input: IconPicker,
      },
      validation: (Rule: any) => Rule.required(),
    },
  ],
  preview: {
    select: {
      icon: "icon",
    },
    prepare({ icon }: { icon: string }) {
      return {
        title: icon ? icon.replace(/Icon$/, "") : "No icon selected",
        media: icon ? () => <Icon icon={icon as IconName} width={24} height={24} /> : null,
      };
    },
  },
};
