import "@/components/shop/shop.css";
import "@/components/content/content.css";

// service pages, kitchen styles and the blog share the shop's look (shop.css) plus their own (content.css)
export default function ContentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
