import { useState, useEffect, useMemo } from 'react';
import useDebounce from '../hooks/useDebounce';
import { fetchPagination, fetchUsers } from '../services/api';
import SearchBar from './SearchBar';
import Pagination from './Pagination';

export default function Users (){
  const [users,setUsers] = useState([]);
  const [loading,setLoading] = useState(false);
  const [error, setError] = useState(null); 
  const [person,setPerson] = useState("");
  // const [debounceValue, setDebouncedValue] = useState("")
  const debouncedValue = useDebounce(person,500)
  const [currentPage, setCurrentPage] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);

  const USERS_PER_PAGE = 3 ;

  // useEffect(() => {
  //   setLoading(true);
  //   fetchUsers()
  //   .then((data) => { setUsers(data) ; setLoading(false); })
  //   .catch(err => { setError(err.message); setLoading(false); });
  // },[])

  // fetch('https://jsonplaceholder.typicode.com/users')
    // .then((res) => {
    //     if (!res.ok) throw new Error("Failed to fetch");
    //     return res.json();
    //   })

  useEffect(() => {
    setLoading(true)
    fetchPagination({ page: currentPage, limit: USERS_PER_PAGE})
    .then((res) => {
      setUsers(res.data);
      setTotalUsers(res.totalCount);
      setLoading(false);
    })
    .catch((err) => {
      setError(err.message);
      setLoading(false);
    });
  },[currentPage])

  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setDebouncedValue(person);
  //   }, 500);

  //   return () => clearTimeout(timer);
  // }, [person]);


  const filteredUser = useMemo(()=> {
    return users.filter((user) =>  
      user.name.toLowerCase().includes(debouncedValue.toLowerCase())
    )
  },[users,debouncedValue])

  // const totalPage = Math.ceil(filteredUser.length / USERS_PER_PAGE)
  const totalPage = Math.ceil(totalUsers.length / USERS_PER_PAGE)

  // const start = (currentPage - 1) * USERS_PER_PAGE;

  // const paginatedUsers = filteredUser.slice(start,start + USERS_PER_PAGE)

  if(loading) return <h2>Loading....</h2>
  if(error) return <h2>Error: {error}</h2>

  return(
    <>
      <h1>Users List </h1>
      <SearchBar 
       value={person}
       onChange= {(e) => {
        setPerson(e.target.value)
        setCurrentPage(1);
       } }
      />
      <ul>
        { filteredUser.map((user) =>(
         <li key= {user.id}>
	          <h3>{user.name}</h3>
            <p>{user.email}</p>
         </li>
      	))}
      </ul>

      <Pagination
         currentPage={currentPage}
         setCurrentPage={setCurrentPage}
         totalPage={totalPage} 
      />
    </>
  )
}