
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Box, Flex, Text, Avatar } from "@chakra-ui/react";
import { FaBed, FaBath } from "react-icons/fa";
import { BsGridFill } from "react-icons/bs";
import { GoVerified } from "react-icons/go";
import millify from "millify";

const defaultImage = "/images/house.jpg";

const Property = ({ property }) => {
    const {
        coverPhoto,
        price,
        rentFrequency,
        rooms,
        title,
        baths,
        area,
        agency,
        isVerified,
        externalID,
    } = property;

    // New API returns title as { en: "Property title" }
    const propertyTitle =
        typeof title === "string"
            ? title
            : title?.en || "Property";

    // Use the larger image when available
    const rawImageUrl =
        coverPhoto?.url_1 ||
        coverPhoto?.url ||
        defaultImage;

    const imageUrl =
        typeof rawImageUrl === "string"
            ? rawImageUrl.replace(
                "images.byt.com",
                "images.bayut.com"
            )
            : defaultImage;

    const [imageSrc, setImageSrc] = useState(imageUrl);

    const agencyLogo = agency?.logo?.id
        ? `https://images.bayut.com/thumbnails/${agency.logo.id}-400x300.jpeg`
        : undefined;

    return (
        <Link href={`/property/${externalID}`} passHref>
            <a
                onClick={() => {
                    const displayImageUrl =
                        typeof imageSrc === "string"
                            ? imageSrc
                            : imageSrc?.src || "";

                    sessionStorage.setItem(
                        "selectedProperty",
                        JSON.stringify({
                            ...property,
                            _displayImage: displayImageUrl,
                        })
                    );
                }}

                style={{
                    display: "block",
                    textDecoration: "none",
                    color: "inherit",
                }}
            >
                <Flex
                    flexWrap="wrap"
                    w={{ base: "100%", md: "420px" }}
                    maxW="100%"
                    boxSizing="border-box"
                    p="5"
                    pt="0"
                    justifyContent="flex-start"
                    cursor="pointer"
                >
                    <Box>
                        <Image
                            src={imageSrc}
                            width={400}
                            height={260}
                            alt={propertyTitle}
                            unoptimized
                            onError={() => setImageSrc(defaultImage)}
                        />
                    </Box>

                    <Box w="full">
                        <Flex
                            pt="2"
                            alignItems="center"
                            justifyContent="space-between"
                        >
                            <Flex alignItems="center">
                                <Box pr="3" color="green.400">
                                    {isVerified && <GoVerified />}
                                </Box>

                                <Text fontWeight="bold" fontSize="lg">
                                    AED {millify(price || 0)}
                                    {rentFrequency && `/${rentFrequency}`}
                                </Text>
                            </Flex>

                            <Avatar size="sm" src={agencyLogo} />
                        </Flex>

                        <Flex
                            alignItems="center"
                            justifyContent="space-between"
                            p="1"
                            w="250px"
                            color="blue.400"
                        >
                            {rooms ?? 0} <FaBed />
                            |
                            {baths ?? 0} <FaBath />
                            |
                            {millify(area || 0)} sqft <BsGridFill />
                        </Flex>

                        <Text fontSize="lg">
                            {propertyTitle.length > 30
                                ? `${propertyTitle.substring(0, 30)}...`
                                : propertyTitle}
                        </Text>
                    </Box>
                </Flex>
            </a>
        </Link>
    );
};

export default Property;
