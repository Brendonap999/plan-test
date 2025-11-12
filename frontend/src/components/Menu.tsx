import { NavLink } from 'react-router';

const links = [
  {
    label: 'Dashboard',
    path: '/',
  },
];

export const Menu = () => {
  return (
    <>
      <aside
        id="neo-mobile-menu"
        className="flex flex-row w-full gap-6 bg-gray-900 p-2 text-white"
      >
        {links.map((link) => (
          <NavLink
            to={link.path}
            key={link.label}
            className="p-2 text-left text-base font-semibold transition hover:bg-white/10 cursor-pointer rounded-md"
          >
            {link.label}
          </NavLink>
        ))}
      </aside>
    </>
  );
};
