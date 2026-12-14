import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import { Flex, Box, Text, Icon, Button } from "@chakra-ui/react";
import { BsFilter } from "react-icons/bs";

import SearchFilters from "../components/SearchFilters";
import Property from "../components/Property";
import noResult from "../assets/images/noresult.svg";
import { fetchApi } from "../utils/fetchApi";

export default function Search({
  properties,
  totalPages,
  currentPage,
}) {
  const [searchFilters, setSearchFilters] = useState(false);
  const [allProperties, setAllProperties] = useState(properties);
  const [visibleCount, setVisibleCount] = useState(12);
  const [page, setPage] = useState(currentPage);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  useEffect(() => {
    setAllProperties(properties);
    setVisibleCount(12);
    setPage(currentPage);
  }, [properties, currentPage]);

  const visibleProperties = allProperties.slice(0, visibleCount);

  const hasMoreProperties =
    visibleCount < allProperties.length || page < totalPages;

  const handleLoadMore = async () => {
    // First reveal properties already fetched
    if (visibleCount < allProperties.length) {
      setVisibleCount((prev) =>
        Math.min(prev + 12, allProperties.length)
      );
      return;
    }

    // Fetch the next API page
    if (page < totalPages) {
      try {
        setIsLoading(true);

        const queryParams = new URLSearchParams();

        Object.entries(router.query).forEach(([key, value]) => {
          if (Array.isArray(value)) {
            value.forEach((item) => queryParams.append(key, item));
          } else if (value !== undefined) {
            queryParams.set(key, value);
          }
        });

        queryParams.set("page", String(page + 1));

        const response = await fetch(
          `/api/search-properties?${queryParams.toString()}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch properties");
        }

        const data = await response.json();

        setAllProperties((prev) => [
          ...prev,
          ...data.properties,
        ]);

        setPage(data.currentPage);
        setVisibleCount((prev) => prev + 12);
      } catch (error) {
        console.error("Load More error:", error);
      } finally {
        setIsLoading(false);
      }
    }
  };


  return (
    <Box>
      <Flex
        cursor="pointer"
        bg="gray.100"
        borderBottom="1px"
        borderColor="gray.200"
        p="2"
        fontWeight="black"
        fontSize="lg"
        justifyContent="center"
        alignItems="center"
        onClick={() => setSearchFilters((prev) => !prev)}
      >
        <Text>Search Property</Text>
        <Icon paddingLeft="2" w="7" as={BsFilter} />
      </Flex>

      {searchFilters && <SearchFilters />}

      <Text fontSize="2xl" p="4" fontWeight="bold">
        Properties {router.query.purpose}
      </Text>

      <Flex flexWrap="wrap">
        {visibleProperties.map((property) => (
          <Property property={property} key={property.id} />
        ))}
      </Flex>

      {hasMoreProperties && (
        <Flex justifyContent="center" my="8">
          <Button
            colorScheme="blue"
            onClick={handleLoadMore}
            isLoading={isLoading}
            loadingText="Loading..."
          >
            Load More
          </Button>
        </Flex>
      )}

      {allProperties.length === 0 && (
        <Flex
          justifyContent="center"
          alignItems="center"
          flexDirection="column"
          my="5"
        >
          <Image src={noResult} alt="No results" />
          <Text fontSize="2xl" mt="3">
            No results found
          </Text>
        </Flex>
      )}
    </Box>
  );
}



export async function getServerSideProps({ query }) {
  try {
    // Convert old dropdown values to the new Bayut API values
    const sortMapping = {
      "price-asc": "lowest_price",
      "price-des": "highest_price",
      "date-asc": "latest",
      "verified-score": "verified",
    };

    const requestedSort = query.sort || "popular";

    const params = {
      page: 1,
      langs: "en",
      sort_order: sortMapping[requestedSort] || "popular",
      purpose: query.purpose || "for-rent",
    };

    if (query.location_ids) {
      params.location_ids = query.location_ids;
    }

    if (query.minPrice) {
      params.price_min = Number(query.minPrice);
    }

    if (query.maxPrice) {
      params.price_max = Number(query.maxPrice);
    }

    if (query.roomsMin) {
      params.rooms = query.roomsMin;
    }

    if (query.bathsMin) {
      params.baths = query.bathsMin;
    }

    if (query.areaMax) {
      params.area_max = Number(query.areaMax);
    }

    if (query.rentFrequency && params.purpose === "for-rent") {
      params.rent_frequency = query.rentFrequency;
    }

    if (query.furnishingStatus) {
      params.is_furnished = query.furnishingStatus;
    }
    if (query.propertyType) {
      params.property_type = query.propertyType;
    }

    const response = await fetchApi("/search-property", params);

    return {
      props: {
        properties: response?.data?.properties || [],
        totalPages: response?.data?.totalPages || 1,
        currentPage: response?.data?.page || 1,
      },
    };
  } catch (error) {
    console.error("Search page error:", error.message);

    return {
      props: {
        properties: [],
      },
    };
  }
}

