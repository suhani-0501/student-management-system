import { useState } from "react";
function SearchStudent({onSearch}) {
    const [searchText, setSearchText] = useState("");
    return (
        <div>
            <input type="text" placeholder="Search student by name" value={searchText} onChange={(e) => setSearchText(e.target.value)}/>

            <button onClick={() => onSearch(searchText)} >Find</button>
            <button onClick={() => {
                setSearchText("");
                onSearch("");
            }}>Clear</button>
        </div>
    );
}

export default SearchStudent;