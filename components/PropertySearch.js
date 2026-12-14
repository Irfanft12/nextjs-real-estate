
import { useState } from "react";
import { useRouter } from "next/router";
import { Box, Flex, Text, Button } from "@chakra-ui/react";

const PropertySearch = () => {
  const router = useRouter();
  const [purpose, setPurpose] = useState("for-rent");

  const handleSearch = () => {
    router.push({
      pathname: "/search",
      query: { purpose },
    });
  };

  return (
    <Box
      maxW="1000px"
      mx="auto"
      my="8"
      p={{ base: "4", md: "8" }}
      borderRadius="xl"
      boxShadow="lg"
      bg="white"
    >
      <Text fontSize="2xl" fontWeight="bold" mb="2">
        Find a property that feels like home
      </Text>

      <Text color="gray.500" mb="5">
        Search properties for sale or rent.
      </Text>

      <Flex gap="3" mb="5">
        <Button
          flex="1"
          colorScheme={purpose === "for-sale" ? "blue" : "gray"}
          variant={purpose === "for-sale" ? "solid" : "outline"}
          onClick={() => setPurpose("for-sale")}
        >
          Buy
        </Button>

        <Button
          flex="1"
          colorScheme={purpose === "for-rent" ? "blue" : "gray"}
          variant={purpose === "for-rent" ? "solid" : "outline"}
          onClick={() => setPurpose("for-rent")}
        >
          Rent
        </Button>
      </Flex>

      <Button
        colorScheme="blue"
        width="100%"
        onClick={handleSearch}
      >
        Search Properties
      </Button>
    </Box>
  );
};

export default PropertySearch;
