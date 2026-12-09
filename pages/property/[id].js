import { useState, useEffect } from "react";
import { Box, Flex, Text, Avatar, Image, Button } from "@chakra-ui/react";
import { FaBed, FaBath } from "react-icons/fa";
import { BsGridFill } from "react-icons/bs";
import { GoVerified } from "react-icons/go";
import millify from "millify";
import sanitizeHtml from "@mdaemon/sanitize-html";

import { baseUrl, fetchApi } from "../../utils/fetchApi";

const PropertyDetails = ({ propertyDetails }) => {
  
  const [savedProperty, setSavedProperty] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const showPreviousImage = () => {
  setActiveImageIndex((currentIndex) =>
    currentIndex === 0
      ? galleryImages.length - 1
      : currentIndex - 1
  );
};

const showNextImage = () => {
  setActiveImageIndex((currentIndex) =>
    currentIndex === galleryImages.length - 1
      ? 0
      : currentIndex + 1
  );
};

  useEffect(() => {
    try {
      const storedProperty = sessionStorage.getItem("selectedProperty");

      if (storedProperty) {
        setSavedProperty(JSON.parse(storedProperty));
      }
    } catch (error) {
      console.error("Unable to load saved property:", error);
    }
  }, []);



  // Prefer complete API details; use saved search data as fallback.
  const property = propertyDetails
  ? {
      ...savedProperty,
      ...propertyDetails,
      _displayImage:
        propertyDetails?._displayImage ||
        savedProperty?._displayImage,
    }
  : savedProperty;

  const galleryImages = Array.isArray(property?.photos)
  ? property.photos
      .filter((photo) => photo?.id)
      .map(
        (photo) =>
          `https://images.bayut.com/thumbnails/${photo.id}-1066x800.jpeg`
      )
  : [];

  useEffect(() => {
  if (galleryImages.length <= 1 && !isLightboxOpen) return;

  const handleKeyDown = (event) => {
    if (event.key === "Escape" && isLightboxOpen) {
      setIsLightboxOpen(false);
      return;
    }

    if (
      event.target.tagName === "INPUT" ||
      event.target.tagName === "TEXTAREA" ||
      event.target.isContentEditable
    ) {
      return;
    }

    if (event.key === "ArrowLeft" && galleryImages.length > 1) {
      setActiveImageIndex((currentIndex) =>
        currentIndex === 0
          ? galleryImages.length - 1
          : currentIndex - 1
      );
    }

    if (event.key === "ArrowRight" && galleryImages.length > 1) {
      setActiveImageIndex((currentIndex) =>
        currentIndex === galleryImages.length - 1
          ? 0
          : currentIndex + 1
      );
    }
  };

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    window.removeEventListener("keydown", handleKeyDown);
  };
}, [galleryImages.length, isLightboxOpen]);

useEffect(() => {
  if (!isLightboxOpen) return;

  document.body.style.overflow = "hidden";

  return () => {
    document.body.style.overflow = "";
  };
}, [isLightboxOpen]);

  if (!property) {
    return (
      <Text p="5">
        Property details are unavailable. Please return to search and select a property.
      </Text>
    );
  }

  const {
    coverPhoto,
    photos,
    price,
    rentFrequency,
    rooms,
    title,
    baths,
    area,
    agency,
    isVerified,
    description,
    type,
    purpose,
    furnishingStatus,
    contactName,
    phoneNumber,
  } = property;

  const amenities = Array.isArray(property.amenities)
    ? property.amenities
    : [];

const savedImage = property?._displayImage;

const coverImage =
  (typeof savedImage === "string" && savedImage) ||
  (coverPhoto?.id
    ? `https://images.bayut.com/thumbnails/${coverPhoto.id}-1066x800.jpeg`
    : "");

    

  const propertyTitle =
    typeof title === "string" ? title : title?.en || "Property";

  const propertyDescription =
    typeof description === "string"
      ? description
      : description?.en || "Description unavailable.";

  const sanitizedDescription = sanitizeHtml(propertyDescription);

  const mobile = phoneNumber?.mobile || phoneNumber?.phone;
  const whatsapp = phoneNumber?.whatsapp;

  const whatsappLink = whatsapp
    ? `https://wa.me/${whatsapp.replace(/\D/g, "")}`
    : null;

  return (
    <Box maxWidth="1000px" margin="auto" p="4">
      {!propertyDetails && (
        <Box
          bg="orange.50"
          color="orange.800"
          p="3"
          borderRadius="md"
          mb="4"
        >
          Showing available search results. Additional property details
          are temporarily unavailable.
        </Box>
      )}
      <Box width="full" p="6">
        {(galleryImages.length > 0 || coverImage) ? (
          <Box position="relative" mb="4">
            <Image
              src={
                galleryImages[activeImageIndex] ||
                coverImage
              }
              alt={propertyTitle}
              width="100%"
              height={{ base: "250px", md: "450px" }}
              objectFit="cover"
              borderRadius="lg"
              cursor="pointer"
              onClick={() => setIsLightboxOpen(true)}
            />
            {galleryImages.length > 1 && (
  <>
              {/* Previous button */}
              <Button
                position="absolute"
                left="3"
                top="50%"
                transform="translateY(-50%)"
                borderRadius="full"
                colorScheme="blackAlpha"
                onClick={showPreviousImage}
              >
                &#10094;
              </Button>

              {/* Next button */}
              <Button
                position="absolute"
                right="3"
                top="50%"
                transform="translateY(-50%)"
                borderRadius="full"
                colorScheme="blackAlpha"
                onClick={showNextImage}
              >
                &#10095;
              </Button>
            </>
          )}
          </Box>
        ) : (
          <Text>No image available</Text>
        )}
          {galleryImages.length > 1 && (
            <Flex gap="3" overflowX="auto" pb="2">
              {galleryImages.map((image, index) => (
                <Image
                  key={index}
                  src={image}
                  alt={`Property image ${index + 1}`}
                  boxSize="100px"
                  objectFit="cover"
                  borderRadius="md"
                  cursor="pointer"
                  border={
                    activeImageIndex === index
                      ? "3px solid teal"
                      : "2px solid transparent"
                  }
                  onClick={() => setActiveImageIndex(index)}
                  flexShrink={0}
                />
              ))}
            </Flex>
          )}
        <Flex
          paddingTop="2"
          alignItems="center"
          justifyContent="space-between"
        >
          <Flex alignItems="center">
            <Box paddingRight="3" color="green.400">
              {isVerified && <GoVerified />}
            </Box>

            <Text fontWeight="bold" fontSize="lg">
              AED {millify(price || 0)}
              {rentFrequency && `/${rentFrequency}`}
            </Text>
          </Flex>

          <Avatar
            size="sm"
            src={
              agency?.logo?.id
                ? `https://images.bayut.com/thumbnails/${agency.logo.id}-400x300.jpeg`
                : undefined
            }
          />
        </Flex>

        <Flex
          alignItems="center"
          justifyContent="space-between"
          p="1"
          w="250px"
          color="blue.400"
        >
          {rooms} <FaBed /> | {baths} <FaBath /> |{" "}
          {millify(area || 0)} sqft <BsGridFill />
        </Flex>

        <Box marginTop="2">
          <Text fontSize="lg" marginBottom="2" fontWeight="bold">
            {propertyTitle}
          </Text>

          <Box
            lineHeight="2"
            color="gray.600"
            sx={{
              "& ul": {
                paddingLeft: "24px",
                marginBottom: "16px",
              },
              "& li": {
                marginBottom: "8px",
                listStyleType: "disc",
              },
              "& strong": {
                fontWeight: "bold",
              },
              "& p": {
                marginBottom: "16px",
              },
            }}
            dangerouslySetInnerHTML={{
              __html: sanitizedDescription,
            }}
          />
        </Box>

        <Box
          mt="8"
          p="5"
          border="1px"
          borderColor="gray.200"
          borderRadius="lg"
          boxShadow="sm"
        >
          <Text fontSize="xl" fontWeight="bold" mb="4">
            Contact Agent
          </Text>

          <Flex alignItems="center" gap="4">
            <Avatar
              size="lg"
              src={agency?.logo?.url}
              name={agency?.name}
            />

            <Box>
              <Text fontWeight="bold" fontSize="lg">
                {agency?.name}
              </Text>

              <Text color="gray.600">
                {contactName || "Property Agent"}
              </Text>
            </Box>
          </Flex>

          {mobile && (
            <Box mt="4">
              <Text color="gray.600" mb="2">
                Phone: {mobile}
              </Text>

              <a href={`tel:${mobile}`}>
                <Text color="blue.500" fontWeight="bold">
                  Call Agent
                </Text>
              </a>
            </Box>
          )}

          {whatsappLink && (
            <Box mt="3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Text color="green.500" fontWeight="bold">
                  Contact on WhatsApp
                </Text>
              </a>
            </Box>
          )}
        </Box>

        <Flex
          flexWrap="wrap"
          textTransform="uppercase"
          justifyContent="space-between"
        >
          <Flex
            justifyContent="space-between"
            w="400px"
            borderBottom="1px"
            borderColor="gray.100"
            p="3"
          >
            <Text>Type</Text>
            <Text fontWeight="bold">{type}</Text>
          </Flex>

          <Flex
            justifyContent="space-between"
            w="400px"
            borderBottom="1px"
            borderColor="gray.100"
            p="3"
          >
            <Text>Purpose</Text>
            <Text fontWeight="bold">{purpose}</Text>
          </Flex>

          {furnishingStatus && (
            <Flex
              justifyContent="space-between"
              w="400px"
              borderBottom="1px"
              borderColor="gray.100"
              p="3"
            >
              <Text>Furnishing Status</Text>
              <Text fontWeight="bold">{furnishingStatus}</Text>
            </Flex>
          )}
        </Flex>

        {amenities.length > 0 && (
          <Box>
            <Text fontSize="2xl" fontWeight="black" marginTop="5">
              Amenities
            </Text>

            <Flex flexWrap="wrap">
              {amenities.flatMap((group) =>
                (group.amenities || []).map((amenity) => (
                  <Text
                    key={`${group.externalGroupID}-${amenity.externalID}`}
                    fontWeight="bold"
                    color="blue.400"
                    fontSize="md"
                    p="2"
                    bg="gray.200"
                    m="1"
                    borderRadius="5"
                  >
                    {amenity.text}
                  </Text>
                ))
              )}
            </Flex>
          </Box>
        )}
      </Box>
      {isLightboxOpen && (
        <Box
          position="fixed"
          top="0"
          left="0"
          width="100vw"
          height="100vh"
          bg="black"
          zIndex="9999"
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Text
            position="absolute"
            top="5"
            left="5"
            color="white"
            fontSize="lg"
          >
            {activeImageIndex + 1} / {galleryImages.length}
          </Text>
          <Image
            src={galleryImages[activeImageIndex] || coverImage}
            alt={propertyTitle}
            maxWidth="90%"
            maxHeight="85vh"
            objectFit="contain"
          />
          <Button
            position="absolute"
            left="5"
            top="50%"
            transform="translateY(-50%)"
            onClick={showPreviousImage}
            isDisabled={galleryImages.length <= 1}
          >
            &#10094;
          </Button>

          <Button
            position="absolute"
            right="5"
            top="50%"
            transform="translateY(-50%)"
            onClick={showNextImage}
            isDisabled={galleryImages.length <= 1}
          >
            &#10095;
          </Button>

          <Button
            position="absolute"
            top="5"
            right="5"
            onClick={() => setIsLightboxOpen(false)}
          >
            ✕
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default PropertyDetails;

export async function getServerSideProps({ params: { id } }) {
  try {
    const response = await fetchApi("/property-details", {
      langs: "en",
      external_id: id,
    });

    return {
      props: {
        propertyDetails: response?.data || null,
      },
    };
  } catch (error) {
    console.error("Property details page error:", {
      status: error.response?.status,
      message: error.message,
    });

    return {
      props: {
        propertyDetails: null,
      },
    };
  }
}
