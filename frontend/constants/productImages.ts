import rice from "@/assets/rice.png";
import carrot from "@/assets/carrot.png";
import tomato from "@/assets/tomato.png";
import potato from "@/assets/potato.png";
import mango from "@/assets/mango.png";
import milk from "@/assets/milk.png";
import eggs from "@/assets/eggs.png";

export const PRODUCT_IMAGE_MAP: Record<string, any> = {
  "rice.png": rice,
  "carrot.png": carrot,
  "tomato.png": tomato,
  "potato.png": potato,
  "mango.png": mango,
  "milk.png": milk,
  "eggs.png": eggs,
};

export const PRODUCT_IMAGE_OPTIONS = [
  { key: "rice.png", label: "চাল", source: rice },
  { key: "carrot.png", label: "গাজর", source: carrot },
  { key: "tomato.png", label: "টমেটো", source: tomato },
  { key: "potato.png", label: "আলু", source: potato },
  { key: "mango.png", label: "আম", source: mango },
  { key: "milk.png", label: "দুধ", source: milk },
  { key: "eggs.png", label: "ডিম", source: eggs },
];

export const getProductImage = (imageName?: string, fallbackName?: string) => {
  if (imageName && PRODUCT_IMAGE_MAP[imageName]) {
    return PRODUCT_IMAGE_MAP[imageName];
  }
  const byName: Record<string, any> = {
    "বাসমতি চাল": rice,
    "গাজর": carrot,
    "টমেটো": tomato,
    "আলু": potato,
    "মিষ্টি আম": mango,
    "দুধ": milk,
    "ডিম": eggs,
  };
  return (fallbackName && byName[fallbackName]) || rice;
};
