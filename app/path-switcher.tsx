// TODO: the ~/jarren ↔ ~/jarren/crypto dropdown is turned off for now, so this
// shows the current path as a plain label. To bring the dropdown back, restore
// this file and the .vbg-custom-switcher-* rules in app/vbg.css from 8ae66d0.
const paths = [
  { href: "/", label: "~/jarren" },
  { href: "/crypto", label: "~/jarren/crypto" },
] as const;

export function PathSwitcher({
  current,
}: {
  current: (typeof paths)[number]["href"];
}) {
  const active = paths.find((path) => path.href === current) ?? paths[0];

  return (
    <div className="vbg-identity vbg-custom-switcher">
      <span className="vbg-mono vbg-heading-24">{active.label}</span>
    </div>
  );
}
