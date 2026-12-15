import Link from "next/link"
import Image from "next/image"
import { Flex, Box, Text, Button } from "@chakra-ui/react"
import { fetchApi } from "../utils/fetchApi";
import Property from "../components/Property"

const Banner = (props) => (
  <Flex flexWrap=" wrap" justifyContent="center" alignItems="center" m="10" >
    <Image src={props.imageUrl} width={500} height={300} alt="Banner" priority={props.purpose === "RENT A HOME"} />
    <Box p="5">
      <Text color="gray.500" fontSize="sm" fontWeight="medium">{props.purpose}</Text>
      <Text fontSize="3xl" fontWeight="bold">
        {props.title1}
        <br />
        {props.title2}
      </Text>
      <Text fontSize="lg" paddingTop="3" paddingBottom="3" color="gray.700">
        {props.desc1}
        <br />
        {props.desc2}
      </Text>
      <Link href={props.linkName} passHref>
        <Button
          as="a"
          fontSize="xl"
          colorScheme="blue"
          size="lg"
        >
          {props.buttonText}
        </Button>
      </Link>
    </Box>
  </Flex>
)

export default function Home({ propertiesForSale, propertiesForRent }) {

  return (
    <Box>
      <Banner
        purpose="RENT A HOME"
        imageUrl="https://bayut-production.s3.eu-central-1.amazonaws.com/image/145426814/33973352624c48628e41f2ec460faba4"
        title1="Rental Homes for"
        title2="Everyone"
        desc1="Explore Apartments, Villas, Homes"
        desc2="and more"
        buttonText="Explore Renting"
        linkName="/search?purpose=for-rent"
      />
      <Flex flexWrap="wrap">
        {
          propertiesForRent.slice(0, 6).map((property) => (
            <Property property={property} key={property.externalID} />
          ))
        }
      </Flex>
      <Banner
        purpose="BUY A HOME"
        imageUrl="https://bayut-production.s3.eu-central-1.amazonaws.com/image/110993385/6a070e8e1bae4f7d8c1429bc303d2008"
        title1="Find, Buy & Own Your"
        title2="Dream Home"
        desc1="Explore Apartments, Villas, Homes"
        desc2="and more"
        buttonText="Explore Buying"
        linkName="/search?purpose=for-sale"
      />
      <Flex flexWrap="wrap">
        {
          propertiesForSale.slice(0, 6).map((property) => (
            <Property property={property} key={property.externalID} />
          ))
        }
      </Flex>
    </Box>
  )
}




export async function getStaticProps() {
  try {
    // Properties for sale
    const propertyForSale = await fetchApi(
      "/search-property",
      {
        location_ids: 5002,
        property_type: "apartments",
        purpose: "for-sale",
        page: 1,
        completion_status: "completed",
        langs: "en",
      }
    );

    // Properties for rent
    const propertyForRent = await fetchApi(
      "/search-property",
      {
        location_ids: 5002,
        property_type: "apartments",
        purpose: "for-rent",
        rent_frequency: "yearly",
        page: 1,
        langs: "en",
      }
    );

    return {
      props: {
        propertiesForSale:
          propertyForSale?.data?.properties || [],
        propertiesForRent:
          propertyForRent?.data?.properties || [],
      },
      revalidate: 3600,
    };
  } catch (error) {
    console.error(
      "Homepage property fetching failed:",
      error.message
    );

    return {
      props: {
        propertiesForSale: [],
        propertiesForRent: [],
      },
      revalidate: 300,
    };
  }
}



