const NavItem = ({ children, href = "#" }) => {
  return (
    <a
      href={href}
      className="text-header-text   text-[16px] font-bold leading-[100%] text-right"
    >
      {children}
    </a>
  );
};

export default NavItem;
