const Navbar = () => {
  return (
    <div className="h-16 bg-white shadow-md flex items-center justify-between px-6">
      <h1 className="text-xl font-semibold text-gray-800">
        Project Dashboard
      </h1>

      <div className="text-right">
        <p className="font-semibold text-gray-700">Arvind Gautam</p>
        <p className="text-sm text-gray-500">Full Stack Developer</p>
      </div>
    </div>
  );
};

export default Navbar;