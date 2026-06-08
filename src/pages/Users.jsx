import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../features/users/userSlice";
import { useUsers } from "../features/users/useUsers";
import SearchBox from "../components/searchBox";
import DataTable from "../components/DataTable/DataTable";
import Pagination from "../components/Pagination";

const Users = () => {
  const dispatch = useDispatch();

  const { data, loading, error } = useSelector((store) => store.user);

  console.log(data);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const {
    search,
    setSearch,
    city,
    setCity,
    page,
    setPage,
    pageSize,
    filteredUsers,
    paginatedUsers,
  } = useUsers(data);

  const columns = useMemo(
    () => [
      {
        key: "name",
        header: "Name",
        render: (user) => user.name,
      },
      {
        key: "email",
        header: "Email",
        render: (user) => user.email,
      },
      {
        key: "city",
        header: "City",
        render: (user) => user.address.city,
      },
    ],
    [],
  );

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

  return (
    <>
      <SearchBox value={search} onChange={setSearch} />

      <DataTable columns={columns} data={paginatedUsers} />

      <Pagination page={page} totalPages={Math.ceil(filteredUsers?.length / 5)} onPageChange={setPage} />
    </>
  );
};

export default Users;
