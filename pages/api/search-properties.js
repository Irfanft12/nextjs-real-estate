
import { fetchApi } from "../../utils/fetchApi";

export default async function handler(req, res) {
    if (req.method !== "GET") {
        return res.status(405).json({ message: "Method not allowed" });
    }

    try {
        const {
            page = "1",
            purpose = "for-rent",
            sort,
            location_ids,
            minPrice,
            maxPrice,
            roomsMin,
            bathsMin,
            areaMax,
            rentFrequency,
            furnishingStatus,
            propertyType,
        } = req.query;

        const sortMapping = {
            "price-asc": "lowest_price",
            "price-des": "highest_price",
            "date-asc": "latest",
            "verified-score": "verified",
        };

        const params = {
            page: Number(page),
            hitsPerPage: 24,
            langs: "en",
            sort_order: sortMapping[sort] || "popular",
            purpose,
        };

        if (location_ids) params.location_ids = location_ids;
        if (minPrice) params.price_min = Number(minPrice);
        if (maxPrice) params.price_max = Number(maxPrice);
        if (roomsMin) params.rooms = roomsMin;
        if (bathsMin) params.baths = bathsMin;
        if (areaMax) params.area_max = Number(areaMax);

        if (rentFrequency && purpose === "for-rent") {
            params.rent_frequency = rentFrequency;
        }

        if (furnishingStatus) {
            params.is_furnished = furnishingStatus;
        }

        if (propertyType) {
            params.property_type = propertyType;
        }

        const response = await fetchApi("/search-property", params);

        console.log({
            hitsPerPage: response?.data?.hitsPerPage,
            propertiesCount: response?.data?.properties?.length,
        });

        return res.status(200).json({
            properties: response?.data?.properties || [],
            totalPages: response?.data?.totalPages || 1,
            currentPage: response?.data?.page || Number(page),
        });
    } catch (error) {
        console.error("Additional properties API error:", error.message);

        return res.status(500).json({
            message: "Unable to fetch more properties",
        });
    }
}
