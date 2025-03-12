import { useState, useEffect } from "react";




export default function Input() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 1000);

  useEffect(() => {
    console.log(debouncedSearch);

    if (debouncedSearch === '20') {
      console.log('20 +++++');
    }

  }, [debouncedSearch]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setSearch(e.target.value);
  }

  return (
    <div>
      <input
        type="text"
        value={search}
        onChange={handleChange}
        placeholder="Search..."
      />
      <p>Debounced Value: {debouncedSearch}</p>
    </div>
  );
}


function useDebouncedValue<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}