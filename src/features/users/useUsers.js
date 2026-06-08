import { useMemo, useState } from "react";

export const useUsers = (users = []) => {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [page, setPage] = useState(1);

  const pageSize = 5;

  const filteredUsers = useMemo(() => {
    return users?.filter((user) => {
      const matchesSearch = user.name
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesCity = !city || user.address.city === city;

      return matchesSearch && matchesCity;
    });
  }, [users, search, city]);

  const paginatedUsers = useMemo(() => {
    const start = (page - 1) * pageSize;
    console.log(users, "Users list");

    return filteredUsers?.slice(start, start + pageSize);
  }, [page, pageSize, filteredUsers]);

  console.log(paginatedUsers, "Pagination");

  return {
    search,
    setSearch,
    city,
    setCity,
    page,
    setPage,
    pageSize,
    filteredUsers,
    paginatedUsers,
  };
};
