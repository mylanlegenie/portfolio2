import Burger from "../atoms/Burger";
export default function NavBar() {
  return (
    <nav className="flex items-center justify-around mt-5">
      <div>
        <h1>Mylan.dev</h1>
        <span className="block w-[90vw] h-0.5 bg-black m-auto" />
      </div>
      <Burger />
    </nav>
  );
}
