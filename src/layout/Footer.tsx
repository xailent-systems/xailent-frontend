import { navigation } from "../content/navigation";

export function Header() {
  return (
    <header className="border-b border-neutral-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <span className="font-semibold tracking-wide">XAILENT</span>
        <nav className="flex gap-6 text-sm text-neutral-400">
          {navigation.map((item) => (
            <a key={item.label} href={item.href} className="hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}