export type PackTheme = "coral" | "forest" | "ocean" | "slate" | "sunset" | "violet";
export type IconVariant = "tile" | "solid" | "dark";

export function packIcon(
  name: string,
  variant: IconVariant = "tile",
  theme: PackTheme = "coral"
): string {
  return `/assets/pack/icons/${theme}/${variant}/${name}.png`;
}

export function homeSectionAsset(
  name:
    | "hero_background"
    | "industries_panel"
    | "estimate_cta_banner"
    | "footer_background"
    | "world_dot_map"
    | "world_dot_map_dark"
    | "section_illustration_1"
    | "section_illustration_2"
    | "section_illustration_3"
    | "section_illustration_4",
  theme: PackTheme = "coral"
): string {
  return `/assets/pack/home_sections/${name}_${theme}.png`;
}

export function shapeAsset(
  name: string,
  theme: PackTheme = "coral"
): string {
  return `/assets/pack/shapes/${name}_${theme}.png`;
}

export function avatarAsset(index: number): string {
  const safe = ((index % 10) + 1).toString().padStart(2, "0");
  return `/assets/pack/avatars/avatar_${safe}.png`;
}

export function blogCoverAsset(index: number): string {
  const safe = ((index % 12) + 1).toString().padStart(2, "0");
  return `/assets/pack/blog_posts/post_${safe}.png`;
}

export function pageAsset(
  section:
    | "company"
    | "hire"
    | "home"
    | "industry"
    | "resources"
    | "services"
    | "solution"
    | "utility",
  key: string,
  kind: "hero" | "card" | "banner" = "hero"
): string {
  return `/assets/pack/pages/${section}/${key}_${kind}.png`;
}

export const serviceIconMap: Record<string, string> = {
  "mern-stack-development": "code",
  "nextjs-development": "globe",
  "nodejs-api-development": "terminal",
  "saas-platforms": "layers",
  "react-native-development": "reactnative",
  "flutter-development": "flutter",
  "mobile-app-development": "mobile",
  "pwa-development": "phone",
  "ai-school-erp": "edu",
  "smart-test-systems": "testing",
  "it-solution-consulting": "briefcase",
  "ai-automation": "aibot",
  "ai-chatbots": "chat",
  "computer-vision": "bulb",
  "workflow-automation": "bolt",
  "qr-kiosk-systems": "qr",
  "realtime-dashboards": "realtime",
  "ecommerce-development": "cart",
  "digital-marketing": "marketing",
  "ui-ux-design": "uiux",
  "qa-testing": "testing",
  "devops-vps": "devops",
};

export const servicePageKeyMap: Record<string, string> = {
  "mern-stack-development": "web-cms-ecommerce",
  "nextjs-development": "web-cms-ecommerce",
  "nodejs-api-development": "web-cms-ecommerce",
  "saas-platforms": "web-cms-ecommerce",
  "ecommerce-development": "web-cms-ecommerce",
  "react-native-development": "mobile-app",
  "flutter-development": "mobile-app",
  "mobile-app-development": "mobile-app",
  "pwa-development": "mobile-app",
  "ai-school-erp": "real-time-solutions",
  "smart-test-systems": "testing-qa",
  "it-solution-consulting": "web-cms-ecommerce",
  "ai-automation": "real-time-solutions",
  "ai-chatbots": "real-time-solutions",
  "computer-vision": "real-time-solutions",
  "workflow-automation": "real-time-solutions",
  "qr-kiosk-systems": "real-time-solutions",
  "realtime-dashboards": "real-time-solutions",
  "digital-marketing": "digital-marketing",
  "ui-ux-design": "ui-ux",
  "qa-testing": "testing-qa",
  "devops-vps": "testing-qa",
};

export const hireIconMap: Record<string, string> = {
  "mern-stack": "stack",
  nextjs: "globe",
  reactjs: "code",
  nodejs: "terminal",
  nestjs: "layers",
  "react-native": "reactnative",
  flutter: "flutter",
  "python-ai": "aibot",
  wordpress: "cms",
  shopify: "cart",
  "ui-ux-designer": "uiux",
  "qa-engineer": "qa",
  devops: "devops",
};

export const hirePageKeyMap: Record<string, string> = {
  "mern-stack": "mern-next",
  nextjs: "mern-next",
  reactjs: "mern-next",
  nodejs: "mern-next",
  nestjs: "mern-next",
  "react-native": "react-native",
  flutter: "flutter",
  "python-ai": "python",
  wordpress: "wordpress",
  shopify: "wordpress",
  "ui-ux-designer": "ui-ux",
  "qa-engineer": "qa",
  devops: "devops",
};

export const industryPageKeyMap: Record<string, string> = {
  "education-learning": "education",
  "medical-healthcare": "healthcare",
  "travel-hospitality": "travel",
  "real-estate": "real-estate",
  "banking-finance": "banking",
  ecommerce: "ecommerce",
  "fitness-wellness": "fitness",
  "media-entertainment": "media",
  "energy-utilities": "energy",
  "sports-gaming": "sports",
  "social-networking": "social",
  "logistics-distribution": "logistics",
};

export const industryIconMap: Record<string, string> = {
  "education-learning": "edu",
  "medical-healthcare": "health",
  "travel-hospitality": "plane",
  "real-estate": "home",
  "banking-finance": "bank",
  ecommerce: "cart",
  "fitness-wellness": "fitness",
  "media-entertainment": "media",
  "energy-utilities": "energy",
  "sports-gaming": "sports",
  "social-networking": "social",
  "logistics-distribution": "truck",
};

export const solutionPageKeyMap: Record<string, string> = {
  "ai-school-erp": "admission-kiosk",
  "smart-test-system": "ai-interview",
  "qr-verification-system": "qr-verification",
  "admission-kiosk": "admission-kiosk",
  "ai-interview-assistant": "ai-interview",
};
