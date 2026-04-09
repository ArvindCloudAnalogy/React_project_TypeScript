interface Props {
  category: string;
  setCategory: (value: string) => void;
}

const Filter = ({ category, setCategory }: Props) => {
  return (
    <select
      value={category}
      onChange={(e) => setCategory(e.target.value)}
      className="w-full p-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
    >
      <option value="">All Categories</option>
      <option value="Mobile">Mobile</option>
      <option value="Laptop">Laptop</option>
      <option value="Accessories">Accessories</option>
    </select>
  );
};

export default Filter;