
import { Flex, Select, Box } from "@chakra-ui/react";
import { useRouter } from "next/router";

import { filterData, getFilterValues } from "../utils/filterData";

const SearchFilters = () => {
  const router = useRouter();

const searchProperties = (filterValues) => {
    const query = { ...router.query };
    const values = getFilterValues(filterValues);

    values.forEach((item) => {
        query[item.name] = item.value;
    });

    // Remove rental frequency when switching to Buy
    if (query.purpose === "for-sale") {
        delete query.rentFrequency;
    }

    router.push({ pathname: router.pathname, query });
};

  return (
    <Flex
      bg="gray.100"
      p="4"
      justifyContent="center"
      flexWrap="wrap"
      gap="2"
    >
      {filterData.map((filter) => {
        // Rent frequency is only applicable to rental properties
        if (
          filter.queryName === "rentFrequency" &&
          router.query.purpose !== "for-rent"
        ) {
          return null;
        }

        return (
          <Box key={filter.queryName}>
            <Select
              placeholder={filter.placeholder}
              w="fit-content"
              value={router.query[filter.queryName] || ""}
              onChange={(e) =>
                searchProperties({
                  [filter.queryName]: e.target.value,
                })
              }
            >
              {filter.items.map((item) => (
                <option value={item.value} key={item.value}>
                  {item.name}
                </option>
              ))}
            </Select>
          </Box>
        );
      })}
    </Flex>
  );
};

export default SearchFilters;
