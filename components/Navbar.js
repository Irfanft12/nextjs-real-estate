import { useState, useEffect } from "react";
import Link from "next/link";
import {
    Flex,
    Box,
    Spacer,
    Input,
    InputGroup,
    InputLeftElement,
    Button,
    Text,
} from "@chakra-ui/react";
import { BsSearch } from "react-icons/bs";
import { useRouter } from "next/router";

const Navbar = () => {
    const [searchText, setSearchText] = useState("");
    const [locations, setLocations] = useState([]);
    const [selectedLocation, setSelectedLocation] = useState(null);
    const [purpose, setPurpose] = useState("for-rent");

    const router = useRouter();

    const handleSearch = () => {
        if (!selectedLocation) {
            return;
        }

        setLocations([]);

        router.push({
            pathname: "/search",
            query: {
                purpose,
                location_ids: selectedLocation.externalID,
                location_name: selectedLocation.name?.en || "",
            },
        });
    };

    const handlePurposeChange = (newPurpose) => {
        setPurpose(newPurpose);

        if (router.pathname === "/search") {
            const query = { ...router.query, purpose: newPurpose };

            // Rent frequency should not carry over to Buy
            if (newPurpose === "for-sale") {
                delete query.rentFrequency;
            }

            router.push({
                pathname: "/search",
                query,
            });
        }
    };

    useEffect(() => {
        if (selectedLocation || searchText.trim().length < 2) {
            setLocations([]);
            return;
        }

        const timer = setTimeout(async () => {
            try {
                const response = await fetch(
                    `/api/locations?query=${encodeURIComponent(searchText)}`
                );

                const data = await response.json();
                setLocations(data.locations || []);
            } catch (error) {
                console.error("Location search failed:", error);
                setLocations([]);
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [searchText, selectedLocation]);

    useEffect(() => {
        if (!router.isReady) return;

        const { location_ids, location_name, purpose: urlPurpose } = router.query;

        if (location_ids && location_name) {
            setSearchText(location_name);
            setSelectedLocation({
                externalID: location_ids,
                name: {
                    en: location_name,
                },
            });
        }

        if (urlPurpose) {
            setPurpose(urlPurpose);
        }
    }, [router.isReady, router.query]);

    return (
        <Flex
            p="2"
            borderBottom="1px"
            borderColor="gray.100"
            direction={{ base: "column", md: "row" }}
            alignItems={{ base: "stretch", md: "center" }}
            gap={{ base: 3, md: 0 }}
        >
            <Box fontSize="3xl" color="blue.400" fontWeight="bold">
                <Link href="/" paddingLeft="2">Realtor</Link>
            </Box>
            <Spacer display={{ base: "none", md: "block" }} />

            <Flex
                alignItems={{ base: "stretch", md: "center" }}
                direction={{ base: "column", md: "row" }}
                gap="2"
                width={{ base: "100%", md: "650px" }}
                maxW={{ base: "100%", md: "55vw" }}
                mx={{ base: "0", md: "6" }}
            >
                <Flex gap="2" flexShrink={0}>

                    <Button
                        colorScheme={purpose === "for-rent" ? "blue" : "gray"}
                        variant={purpose === "for-rent" ? "solid" : "outline"}
                        onClick={() => handlePurposeChange("for-rent")}
                    >
                        Rent
                    </Button>
                    <Button
                        colorScheme={purpose === "for-sale" ? "blue" : "gray"}
                        variant={purpose === "for-sale" ? "solid" : "outline"}
                        onClick={() => handlePurposeChange("for-sale")}
                    >
                        Buy
                    </Button>

                    
                </Flex>
                <Flex gap="2" width="100%">
                    <Box
                        position="relative"
                        flex="1"
                        minW={{ base: "0", md: "auto" }}
                        width={{ base: "calc(100% - 90px)", md: "auto" }}
                    >
                        <InputGroup>
                            <InputLeftElement pointerEvents="none">
                                <BsSearch color="gray" />
                            </InputLeftElement>

                            <Input
                                placeholder="Enter a city, community or area"
                                value={searchText}
                                onChange={(e) => {
                                    setSearchText(e.target.value);
                                    setSelectedLocation(null);
                                }}
                            />
                        </InputGroup>

                        {locations.length > 0 && (
                            <Box
                                position="absolute"
                                top="100%"
                                left="0"
                                right="0"
                                bg="white"
                                boxShadow="lg"
                                borderRadius="md"
                                mt="1"
                                zIndex="dropdown"
                                maxH="300px"
                                overflowY="auto"
                            >
                                {locations.map((location) => (
                                    <Box
                                        key={location.id}
                                        p="3"
                                        cursor="pointer"
                                        _hover={{ bg: "gray.100" }}
                                        onClick={() => {
                                            setSelectedLocation(location);
                                            setSearchText(location.name?.en || "");
                                            setLocations([]);
                                        }}
                                    >
                                        <Text fontWeight="medium">
                                            {location.name?.en}
                                        </Text>
                                        <Text fontSize="sm" color="gray.500">
                                            {location.path}
                                        </Text>
                                    </Box>
                                ))}
                            </Box>
                        )}
                    </Box>
                    <Button
                        colorScheme="blue"
                        onClick={handleSearch}
                        isDisabled={!selectedLocation}
                    >
                        Search
                    </Button>
                </Flex>

            </Flex>
        </Flex>
    );
};

export default Navbar;