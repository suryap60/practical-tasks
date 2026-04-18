

export const fetchUsers =  async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");

    if(!res.ok) return console.log("failed to fetch users data")
        
    return res.json()
     
}

export const fetchPagination = async ({page,limit}) => {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users?_page=${page}&_limit=${limit}`)

    if(!res.ok ) throw new Error("failed to fetch users data")
        
    const data = await res.json();
    const totalCount = res.headers.get("x-total-count");

    return {
        data,
        totalCount: Number(totalCount),
    };
}