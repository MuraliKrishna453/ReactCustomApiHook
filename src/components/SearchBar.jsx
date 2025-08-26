import { useState } from "react";

const SearchBar = ({ onSearch, resetPage}) => {
   const [value, SetValue] = useState("");

   const handleChange = () => {
    onSearch(value);
    resetPage(0);
   }


   return (
    <div className="search-bar">
      <input
        type="text"
        value={value}
        onChange = {(e) =>  SetValue(e.target.value)}
        placeholder="Search products here..."
        onKeyDown={ (e) => e.Key === 'Enter' && handleChange() }
      />
      < button onClick={handleChange}> Enter </button>
    </div>
   );

}

export default SearchBar;