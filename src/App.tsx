// import { useState, type FormEvent } from "react";
// export function App() {
//     const [search, setSearch] = useState('');
//     const [city, setCity] = useState('');
//     const [metric, setMetric] = useState('');

//     const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
//       event.preventDefault();

//       alert(`Search: ${search}, City: ${city}, Metric: ${metric}`)
//     }

//     return (
//       <main>
//         <h1>Weather Dashboard</h1>
//         <form onSubmit={handleSubmit}>
//           <div>
//             <label htmlFor="search">Search city: </label>
//             <input 
//               type="text" 
//               id="search"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               />
//           </div>
//           <div>
//             <label htmlFor="city">List of cities: </label>
//             <select 
//               name="city" 
//               id="city
//             ">
//               <option value=""></option>
//             </select>
//             <label htmlFor="metric">List of metrics</label>
//             <select name="metric" id="metric">
//               <option value=""></option>
//             </select>
//           </div>
//           <button type="submit">submit</button>
//         </form>
//       </main>
//     );
// }
