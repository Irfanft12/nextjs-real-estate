import { useState } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import { Flex, Box, Text, Icon } from "@chakra-ui/react";
import { BsFilter } from "react-icons/bs";

import SearchFilters from "../components/SearchFilters";
import Property from "../components/Property";
import noResult from "../assets/images/noresult.svg";
import { baseUrl, fetchApi } from "../utils/fetchApi";

export default function Search({ properties }) {
    const [searchFilters, setSearchFilters] = useState(false);
    const router = useRouter();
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
      {properties.map((property) => (
        <Property property={property} key={property.id} />
      ))}
    </Flex>

    {properties.length === 0 && (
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

    if (query.rentFrequency) {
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

