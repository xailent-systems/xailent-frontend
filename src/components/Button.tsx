export function Button({ children }: { children: React.ReactNode }) {
  return (
    <button className="px-5 py-2 bg-white text-black rounded-md">
      {children}
    </button>
  );
}