import NavItem from "../../atom/nav-item/NavItem.jsx";

const Navigation = () => {
  return (
    <nav className="flex items-center gap-8">
      <NavItem href="/">خانه</NavItem>
      <NavItem href="/"> دوره ها</NavItem>
      <NavItem href="/">  اساتید</NavItem>
      <NavItem href="/">  اخبار و مقالات</NavItem>
      <NavItem href="/">  ارتباط با ما</NavItem>

    </nav>
  );
};

export default Navigation;