export interface NavItem {
  title: string;
  href: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const docsNav: NavGroup[] = [
  {
    title: "Getting Started",
    items: [
      { title: "Introduction", href: "/docs" },
      { title: "Installation", href: "/docs/installation" },
      { title: "Theming", href: "/docs/theming" },
    ],
  },
  {
    title: "Inputs & Forms",
    items: [
      { title: "Button", href: "/docs/components/button" },
      { title: "Button Group", href: "/docs/components/button-group" },
      { title: "Input", href: "/docs/components/input" },
      { title: "Input Group", href: "/docs/components/input-group" },
      { title: "Input OTP", href: "/docs/components/input-otp" },
      { title: "Textarea", href: "/docs/components/textarea" },
      { title: "Label", href: "/docs/components/label" },
      { title: "Field", href: "/docs/components/field" },
      { title: "Checkbox", href: "/docs/components/checkbox" },
      { title: "Switch", href: "/docs/components/switch" },
      { title: "Radio Group", href: "/docs/components/radio-group" },
      { title: "Select", href: "/docs/components/select" },
      { title: "Native Select", href: "/docs/components/native-select" },
      { title: "Combobox", href: "/docs/components/combobox" },
      { title: "Slider", href: "/docs/components/slider" },
      { title: "Toggle", href: "/docs/components/toggle" },
      { title: "Toggle Group", href: "/docs/components/toggle-group" },
    ],
  },
  {
    title: "Layout & Structure",
    items: [
      { title: "Card", href: "/docs/components/card" },
      { title: "Separator", href: "/docs/components/separator" },
      { title: "Tabs", href: "/docs/components/tabs" },
      { title: "Accordion", href: "/docs/components/accordion" },
      { title: "Collapsible", href: "/docs/components/collapsible" },
      { title: "Table", href: "/docs/components/table" },
      { title: "Aspect Ratio", href: "/docs/components/aspect-ratio" },
      { title: "Scroll Area", href: "/docs/components/scroll-area" },
      { title: "Resizable", href: "/docs/components/resizable" },
      { title: "Direction", href: "/docs/components/direction" },
    ],
  },
  {
    title: "Overlays",
    items: [
      { title: "Dialog", href: "/docs/components/dialog" },
      { title: "Alert Dialog", href: "/docs/components/alert-dialog" },
      { title: "Sheet", href: "/docs/components/sheet" },
      { title: "Drawer", href: "/docs/components/drawer" },
      { title: "Popover", href: "/docs/components/popover" },
      { title: "Hover Card", href: "/docs/components/hover-card" },
      { title: "Tooltip", href: "/docs/components/tooltip" },
      { title: "Dropdown Menu", href: "/docs/components/dropdown-menu" },
      { title: "Context Menu", href: "/docs/components/context-menu" },
      { title: "Command", href: "/docs/components/command" },
    ],
  },
  {
    title: "Menus & Navigation",
    items: [
      { title: "Menubar", href: "/docs/components/menubar" },
      { title: "Navigation Menu", href: "/docs/components/navigation-menu" },
      { title: "Breadcrumb", href: "/docs/components/breadcrumb" },
      { title: "Pagination", href: "/docs/components/pagination" },
    ],
  },
  {
    title: "Feedback",
    items: [
      { title: "Alert", href: "/docs/components/alert" },
      { title: "Badge", href: "/docs/components/badge" },
      { title: "Progress", href: "/docs/components/progress" },
      { title: "Skeleton", href: "/docs/components/skeleton" },
      { title: "Shimmer", href: "/docs/components/shimmer" },
      { title: "Spinner", href: "/docs/components/spinner" },
      { title: "Empty", href: "/docs/components/empty" },
      { title: "Toast", href: "/docs/components/toast" },
    ],
  },
  {
    title: "Data Display",
    items: [
      { title: "Avatar", href: "/docs/components/avatar" },
      { title: "Kbd", href: "/docs/components/kbd" },
    ],
  },
];
